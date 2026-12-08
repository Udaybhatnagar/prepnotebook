"""Builds server/data/companies.json from LeetCode company-tag CSVs.

Source data: github.com/liquidslr/interview-company-wise-problems (LeetCode
company tags, updated June 2025). Clone it to /tmp/cw, then run:
python3 tools/build_companies.py
"""
import csv, json, os

SRC = '/tmp/cw'
TOP_N = 60

COMPANIES = [
    ('amazon', 'Amazon', 'Amazon', ['Online assessment: coding problems + work-style questions', 'DSA rounds: 1–2 problems each, explain your approach out loud', 'System design for experienced roles', 'Leadership Principles questions in every round'], ['Leadership Principles — prepare STAR stories', 'System Design: URL shortener, rate limiter', 'OOPs: design a parking lot']),
    ('google', 'Google', 'Google', ['Recruiter call, then technical phone screen(s)', '4–5 interviews, mostly coding', 'System design for experienced roles', '“Googleyness” behavioural round'], ['Graphs and DP come up a lot', 'Always state time and space complexity', 'System Design: news feed, search autocomplete']),
    ('microsoft', 'Microsoft', 'Microsoft', ['Online assessment or phone screen', '3–4 interviews mixing DSA and design', 'Final round with a senior interviewer', 'Questions on your projects throughout'], ['OOPs: SOLID and design patterns', 'CS Fundamentals: OS and DBMS basics', 'Your resume projects in depth']),
    ('meta', 'Meta', 'Meta', ['Recruiter call and a technical screen', '2 coding interviews, often 2 problems each', 'System or product design for experienced roles', 'Behavioural round on impact and conflict'], ['Speed: two Mediums in about 40 minutes', 'System Design: design Instagram / news feed', 'Behavioural stories with numbers']),
    ('apple', 'Apple', 'Apple', ['Recruiter and hiring manager calls', 'Technical phone screen', 'Onsite loop with team members', 'Deep questions on your past work'], ['Strong CS fundamentals', 'Clean, well-tested code', 'Your projects in depth']),
    ('adobe', 'Adobe', 'Adobe', ['Online test with coding + MCQs', '2–3 technical interviews', 'Hiring manager round', 'HR round'], ['OOPs and C++/Java basics', 'OS and DBMS questions', 'Puzzles are sometimes asked']),
    ('flipkart', 'Flipkart', 'Flipkart', ['Online coding round', 'Machine coding round (build a small working system)', 'Problem solving / DSA round', 'Hiring manager round'], ['Machine coding: clean classes and extensibility', 'LLD: design a parking lot, splitwise', 'DSA: graphs, DP, heaps']),
    ('uber', 'Uber', 'Uber', ['Online assessment / phone screen', 'Coding rounds', 'System design for experienced roles', 'Behavioural / collaboration round'], ['Graphs and BFS on grids', 'System Design: ride matching, location updates', 'Concurrency basics']),
    ('goldman-sachs', 'Goldman Sachs', 'Goldman Sachs', ['Online test (coding + aptitude)', 'CoderPad technical rounds', 'Technical + managerial rounds', 'HR / fit round'], ['Arrays, strings, hashing', 'Probability and puzzles', 'OOPs and Java basics']),
    ('atlassian', 'Atlassian', 'Atlassian', ['Online coding round', 'Code design / LLD round', 'System design for experienced roles', 'Values round'], ['LLD: rate limiter, snake game', 'Atlassian values — prepare stories', 'Clean, testable code']),
    ('walmart', 'Walmart Labs', 'Walmart Labs', ['Online assessment', '2–3 DSA rounds', 'System design / LLD round', 'Hiring manager round'], ['DSA: trees, graphs, DP', 'Java / Spring or Node basics', 'Projects in depth']),
    ('salesforce', 'Salesforce', 'Salesforce', ['Online assessment', 'Technical rounds on DSA', 'Design round', 'Hiring manager round'], ['DSA Mediums', 'OOPs and design patterns', 'SQL basics']),
    ('oracle', 'Oracle', 'Oracle', ['Online test', 'Technical rounds on DSA + CS fundamentals', 'Hiring manager round', 'HR round'], ['DBMS and SQL in depth', 'OS concepts', 'Java/OOPs']),
    ('bloomberg', 'Bloomberg', 'Bloomberg', ['Phone screen with coding', 'Onsite: 2 coding rounds', 'System design for experienced roles', 'HR + manager round'], ['Design questions: LRU cache, order book', 'Linked lists, stacks, heaps', 'Clear communication']),
    ('paypal', 'PayPal', 'PayPal', ['Online assessment', 'DSA rounds', 'System design / LLD', 'Hiring manager round'], ['Payments basics: idempotency', 'DSA Mediums', 'SQL and APIs']),
    ('swiggy', 'Swiggy', 'Swiggy', ['Online coding round', 'Machine coding round', 'DSA / problem solving', 'Hiring manager round'], ['Machine coding: food ordering system', 'LLD and clean code', 'Graphs and heaps']),
    ('zomato', 'Zomato', 'Zomato', ['Online assessment', 'DSA rounds', 'System design / LLD', 'Culture fit round'], ['LLD: food delivery system', 'DSA Mediums', 'Projects in depth']),
    ('paytm', 'Paytm', 'Paytm', ['Online coding test', 'Technical rounds', 'Managerial round', 'HR round'], ['Arrays, strings, linked lists', 'Java / Node basics', 'DBMS and SQL']),
]

def read(folder, name):
    p = os.path.join(SRC, folder, name)
    return list(csv.DictReader(open(p))) if os.path.exists(p) else []

out = []
for i, (slug, name, folder, rounds, also) in enumerate(COMPANIES):
    rows = read(folder, '5. All.csv')
    recent = {r['Link'].rstrip('/').split('/')[-1] for r in read(folder, '3. Six Months.csv')}
    rows.sort(key=lambda r: -float(r['Frequency'] or 0))
    probs = []
    for j, r in enumerate(rows[:TOP_N]):
        s = r['Link'].rstrip('/').split('/')[-1]
        probs.append({'slug': s, 'title': r['Title'], 'difficulty': r['Difficulty'].capitalize(),
                      'frequency': round(float(r['Frequency'] or 0), 1), 'topics': r['Topics'],
                      'recent': s in recent, 'sort': j})
    out.append({'slug': slug, 'name': name, 'sort': i, 'rounds': rounds, 'also': also,
                'totalTagged': len(rows), 'problems': probs})
    print(f'{name:14} {len(rows):5} tagged, kept {len(probs)}')

json.dump(out, open('server/data/companies.json', 'w'), ensure_ascii=False, indent=1)
