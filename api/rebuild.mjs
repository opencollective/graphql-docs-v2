// Called by the Vercel cron job (see `vercel.json`) to rebuild the site with the current production schema
export async function GET(request) {
  const { CRON_SECRET, DEPLOY_HOOK_URL } = process.env;
  if (!CRON_SECRET || request.headers.get('authorization') !== `Bearer ${CRON_SECRET}`) {
    return new Response('Unauthorized', { status: 401 });
  }
  if (!DEPLOY_HOOK_URL) {
    return new Response('DEPLOY_HOOK_URL is not set', { status: 500 });
  }

  const response = await fetch(DEPLOY_HOOK_URL, { method: 'POST' });
  return new Response(response.ok ? 'Rebuild triggered' : 'The deploy hook failed', { status: response.ok ? 200 : 502 });
}
