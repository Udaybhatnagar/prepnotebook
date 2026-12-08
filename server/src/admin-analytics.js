import { q, one, TZ } from './db.js';
import { httpError } from './routes.js';

export async function analytics(range) {
  const days = range === undefined ? 30 : Number(range);
  if (![7, 30, 90].includes(days) || (range !== undefined && typeof range !== 'string')) {
    throw httpError(400, 'Choose a range of 7, 30 or 90 days.');
  }

  const [views, dailyViews, topPages, devices, mostRead, mostSolved] = await Promise.all([
    one(`WITH dates AS (
      SELECT (now() AT TIME ZONE $1)::date AS today
    ), bounds AS (
      SELECT today::timestamp AT TIME ZONE $1 AS start_today,
        (today - 6)::timestamp AT TIME ZONE $1 AS start_week,
        (today - ($2::int - 1))::timestamp AT TIME ZONE $1 AS start_range FROM dates
    )
    SELECT count(*) FILTER (WHERE created_at >= start_today)::int AS "viewsToday",
      count(*) FILTER (WHERE created_at >= start_week)::int AS "viewsWeek",
      count(DISTINCT visitor_id) FILTER (WHERE created_at >= start_week)::int AS "uniqueWeek",
      count(DISTINCT visitor_id) FILTER (WHERE path = '/' AND created_at >= start_range)::int AS "landingVisitors",
      (SELECT count(*)::int FROM users, bounds WHERE users.created_at >= start_week) AS "signupsWeek",
      (SELECT count(*)::int FROM users, bounds WHERE users.created_at >= start_range) AS "signupsRange"
    FROM page_views CROSS JOIN bounds WHERE created_at >= LEAST(start_week, start_range)`, [TZ, days]),
    q(`WITH daily AS (
      SELECT (created_at AT TIME ZONE $1)::date AS day, count(*)::int AS count
      FROM page_views WHERE created_at >= (((now() AT TIME ZONE $1)::date - 29)::timestamp AT TIME ZONE $1)
      GROUP BY 1
    )
    SELECT d::date AS day, to_char(d, 'DD Mon') AS label, COALESCE(daily.count, 0) AS count
    FROM generate_series((now() AT TIME ZONE $1)::date - 29, (now() AT TIME ZONE $1)::date, interval '1 day') d
    LEFT JOIN daily ON daily.day = d::date ORDER BY d`, [TZ]),
    q(`SELECT path, count(*)::int AS count FROM page_views
      WHERE created_at >= (((now() AT TIME ZONE $1)::date - ($2::int - 1))::timestamp AT TIME ZONE $1)
      GROUP BY path ORDER BY count DESC, path LIMIT 10`, [TZ, days]),
    q(`SELECT device, count(*)::int AS count FROM page_views
      WHERE created_at >= (((now() AT TIME ZONE $1)::date - ($2::int - 1))::timestamp AT TIME ZONE $1)
      GROUP BY device`, [TZ, days]),
    q(`SELECT t.slug, t.title, t.section_slug AS "sectionSlug", count(*)::int AS count
      FROM progress p JOIN topics t ON p.item_key = t.slug
      WHERE p.item_type = 'topic' AND p.done AND t.status = 'published'
        AND p.done_at >= (((now() AT TIME ZONE $1)::date - ($2::int - 1))::timestamp AT TIME ZONE $1)
      GROUP BY t.slug ORDER BY count DESC, t.title, t.slug LIMIT 10`, [TZ, days]),
    q(`SELECT d.slug, d.title, count(*)::int AS count
      FROM progress p JOIN dsa_problems d ON p.item_key = d.slug
      WHERE p.item_type = 'problem' AND p.done
        AND p.done_at >= (((now() AT TIME ZONE $1)::date - ($2::int - 1))::timestamp AT TIME ZONE $1)
      GROUP BY d.slug ORDER BY count DESC, d.title, d.slug LIMIT 10`, [TZ, days]),
  ]);
  const conversion = views.landingVisitors ? Math.round(1000 * views.signupsRange / views.landingVisitors) / 10 : null;
  return { days, ...views, conversion, dailyViews, topPages, devices, mostRead, mostSolved };
}
