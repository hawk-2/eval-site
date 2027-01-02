/**
 * Passes signing in on to Neon's Better Auth, from the site's own address: Safari drops cookies that come from another
 * one. It runs on Vercel as /api/account, and vercel.json sends /account/auth/<path> here. A plain rewrite to Neon isn't
 * enough: Vercel adds x-forwarded-host to it, and Neon refuses that. scripts/build_site.py fills in the address.
 */
const AUTH = 'https://ep-broad-shadow-bm2kqze1.neonauth.c-18.us-east-1.aws.neon.tech/neondb/auth';
/** What the app uses (account-neon.ts). Nothing else is passed on. */
const PATHS = { 'sign-in/email': 'POST', 'sign-up/email': 'POST', 'sign-out': 'POST', token: 'GET', 'token/anonymous': 'GET' };
/** The visitor's address is for Better Auth's limit on tries, which would otherwise count everybody as one. */
const SENT = ['content-type', 'cookie', 'origin', 'user-agent', 'x-forwarded-for'];

const say = (status, code) => Response.json({ code }, { status, headers: { 'cache-control': 'no-store' } });

export default {
  async fetch(request) {
    const url = new URL(request.url, 'https://site.invalid');
    const path = url.searchParams.get('path') ?? url.pathname.replace('/account/auth/', '');
    if (!Object.hasOwn(PATHS, path) || PATHS[path] !== request.method) return say(404, 'NOT_FOUND');
    const headers = new Headers();
    for (const name of SENT) if (request.headers.has(name)) headers.set(name, request.headers.get(name));
    let answer;
    try {
      answer = await fetch(`${AUTH}/${path}`, { method: request.method, headers, body: request.method === 'POST' ? await request.text() : undefined });
    } catch {
      return say(502, 'UNREACHABLE');
    }
    const back = new Headers({ 'content-type': answer.headers.get('content-type') ?? 'application/json', 'cache-control': 'no-store' });
    for (const cookie of answer.headers.getSetCookie()) back.append('set-cookie', cookie);
    return new Response(await answer.text(), { status: answer.status, headers: back });
  },
};
