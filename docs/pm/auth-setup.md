# Auth setup — Google OAuth

PrintFlow uses [nuxt-auth-utils](https://nuxt.com/modules/auth-utils) with
Google as the OAuth provider. All the code is in place — you just need to
create the OAuth client credentials in Google Cloud Console and paste them
into `.env`.

## One-time setup in Google Cloud Console

1. Open <https://console.cloud.google.com>.
2. Create a project (e.g. `printflow-dev`) if you don't have one.
3. Go to **APIs & Services → OAuth consent screen**.
   - User type: **External**
   - App name: `PrintFlow` (or whatever you want to show on the consent screen)
   - Support email: your email
   - Developer contact: your email
   - Save & continue through the scopes / test users screens (defaults are fine
     for dev; add your own Google account as a test user).
4. Go to **APIs & Services → Credentials → Create Credentials → OAuth client ID**.
   - Application type: **Web application**
   - Name: `PrintFlow local dev`
   - Authorized JavaScript origins: `http://localhost:3000`
   - Authorized redirect URIs: `http://localhost:3000/auth/google`
5. Copy the **Client ID** and **Client Secret** shown after creation.

When you're ready to deploy, repeat step 4 with your production URL and its
`/auth/google` callback — or add both as extra entries on the same client.

## Fill in `.env`

Paste the credentials into the existing keys:

```
NUXT_OAUTH_GOOGLE_CLIENT_ID="<paste client id>"
NUXT_OAUTH_GOOGLE_CLIENT_SECRET="<paste client secret>"
```

## Verify the flow

1. Restart `pnpm dev` so the new env vars are picked up.
2. Visit <http://localhost:3000> — you should be redirected to `/login`.
3. Click **Sign in with Google**, complete the flow, and you should land on
   the dashboard with your Google name/avatar showing in the sidebar footer.
4. Sign out from the sidebar dropdown → confirms `/api/auth/logout` clears
   the session and bounces you back to `/login`.
5. Click **Continue as demo user** on `/login` → confirms the shared demo
   sandbox still works without a Google account.

## Notes

- The demo user is kept as a shared, public sandbox for E2E tests, portfolio
  reviewers, or anyone who doesn't want to sign in with Google.
- The user session shape is defined in `shared/types/auth.d.ts`. Add fields
  there if you ever want more info (e.g. `role`) on `useUserSession().user`.
- `getCurrentUserId(event)` in `server/utils/auth.ts` throws 401 if there's
  no session — every API route that touches user-scoped data uses it, so
  unauthenticated requests never leak data across users.
