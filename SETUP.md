# Nexus push setup (dashboard only)
1. Pick a long random string (this is CRON_SECRET). In supabase/setup.sql replace CHANGE_ME with it. Run the file in SQL Editor.
2. Edge Functions > Deploy a new function > Via Editor. Name it `send-push`, paste supabase/send-push/index.ts, and turn OFF "Verify JWT". Deploy.
3. Edge Functions > Secrets. Add: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (mailto:you@example.com), CRON_SECRET.
4. GitHub repo > Settings > Secrets > Actions: SUPABASE_URL, SUPABASE_ANON_KEY (keeps the free project from pausing).
5. Open the deployed app, install it, Settings > Enable reminders, set a reminder time on a habit.
