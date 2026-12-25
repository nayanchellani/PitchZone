# Deploy PitchZone

Use Node 24 and a separate MongoDB database per environment. Keep the server and client in separate services. From the repository root run the following checks.

```sh
npm ci --prefix server
npm test --prefix server
npm ci --prefix client
node --test client/test/forms.test.js
npm run build --prefix client
```

1. Create a MongoDB user restricted to this database and permit access from the API host. Use a TLS connection for hosted MongoDB.
2. In the API host's secret settings set MONGO_URI and a unique JWT_SECRET. Generate a secret locally with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Keep it out of source control.
3. Set NODE_ENV=production and FRONTEND_URL to the exact HTTPS site origin without a trailing slash. Use server as the working directory, install with `npm ci` and run `npm start`. The host provides PORT, otherwise it defaults to 5000.
4. In the static host set VITE_API_URL to the HTTPS API origin without /api or a trailing slash. Run `npm ci` and `npm run build` in client. Publish client/dist with fallback to index.html for client routes. Rebuild after changing the URL. Vite variables are public.
5. Check GET / on the API for the welcome JSON. From the deployed client, sign in with a test account and refresh a nested route. Inspect browser requests for the expected HTTPS host and CORS errors. Verify role restrictions before inviting users.

Use [administrator setup](ADMIN_CREDENTIALS.md) only if needed. Back up the database before deploying changes. Keep the previous frontend and API artifacts together for rollback.
