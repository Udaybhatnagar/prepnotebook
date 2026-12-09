// The ONE place that decides who counts as premium. Every query and check uses these helpers.
// Premium = role 'admin', OR email in ADMIN_EMAIL, OR (is_premium AND (premium_until IS NULL OR premium_until > now())).
import { one } from './db.js';
import { adminEmails } from './auth.js';

const sqlText = (s) => `'${String(s).replaceAll("'", "''")}'`;
const ADMIN_EMAILS_SQL = `ARRAY[${adminEmails.map(sqlText).join(',')}]::text[]`;

/** SQL boolean expression for a users row alias, e.g. premiumSql('u'). */
export const premiumSql = (a = 'u') =>
  `(${a}.role = 'admin' OR ${a}.email = ANY(${ADMIN_EMAILS_SQL}) OR (${a}.is_premium AND (${a}.premium_until IS NULL OR ${a}.premium_until > now())))`;

/** SQL boolean: premium only because of admin rights (always premium, cannot be removed). */
export const alwaysPremiumSql = (a = 'u') => `(${a}.role = 'admin' OR ${a}.email = ANY(${ADMIN_EMAILS_SQL}))`;

/** Same rule in JS for a row that has role, email, is_premium, premium_until. */
export function isPremium(u) {
  if (!u) return false;
  if (u.role === 'admin' || adminEmails.includes(u.email)) return true;
  return !!u.is_premium && (!u.premium_until || new Date(u.premium_until) > new Date());
}

export async function premiumStatusFor(userId) {
  return one(`SELECT ${premiumSql('u')} AS premium, ${alwaysPremiumSql('u')} AS "isAdmin",
    u.premium_until AS until FROM users u WHERE u.id = $1`, [userId]);
}

/** Express middleware: 403 { code: 'PREMIUM_REQUIRED' } for non-premium users. */
export function requirePremium(req, res, next) {
  premiumStatusFor(req.user.id).then((s) => {
    if (!s?.premium) return res.status(403).json({ error: 'This is a Premium feature.', code: 'PREMIUM_REQUIRED' });
    req.premium = s;
    next();
  }, next);
}
