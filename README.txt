UGC AGENCY INDIA — WEBSITE PACKAGE

Files:
- index.html: public website, creator directory and creator application form
- admin.html: admin login, application review, creator profiles and video upload
- config.js: the only file where you add Supabase Project URL and Publishable key
- setup.sql: additive database setup

IMPORTANT
1. Keep your existing Tally form and Google Sheets integration. This package preserves the old Tally link.
2. Do not put a Supabase secret/service_role key anywhere in this website.
3. The creator-videos bucket is public so published intro video URLs can play in the directory. Upload only videos you have permission to publish.
4. The website is a starter implementation and must be tested before public launch.
5. Contact details currently shown on the site: ugc.agency.india@gmail.com and +91 95713 77856.
6. Design uses charcoal, ivory and muted gold; no blue accent.

SETUP
A. In Supabase SQL Editor, run setup.sql.
B. In config.js, replace the two placeholder strings with your Supabase Project URL and Publishable key.
C. Upload index.html, admin.html, config.js to the GitHub repository root and allow Netlify to redeploy.
D. Open /admin.html and sign in using the authorised Supabase admin account.
E. Test one application, one admin-created creator profile, video playback, mobile layout, and contact links before launch.

Do not share passwords or API keys in chat.
