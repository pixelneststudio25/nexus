import webpush from "npm:web-push@3.6.7";
webpush.setVapidDetails(Deno.env.get("VAPID_SUBJECT")!, Deno.env.get("VAPID_PUBLIC_KEY")!, Deno.env.get("VAPID_PRIVATE_KEY")!);
Deno.serve(async (req) => {
  if (req.headers.get("x-nexus-secret") !== Deno.env.get("CRON_SECRET")) return new Response("no", { status: 401 });
  const items = await req.json();
  await Promise.allSettled(items.map((i: any) => webpush.sendNotification(i.sub,
    JSON.stringify({ title: "Nexus", body: `Time for ${i.title}. You've got this.`, habit: i.habit }), { urgency: "high", TTL: 3600 })));
  return new Response("ok");
});
