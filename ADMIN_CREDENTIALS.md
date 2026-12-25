# Administrator setup

Use a private terminal with the server environment configured. Provide ADMIN_EMAIL and a unique ADMIN_PASSWORD (16+ characters) using a secret manager for the setup process only. Run `npm run create-admin` from server, then remove both values from the environment. The script skips an existing administrator.

If an earlier deployment used the published defaults, rotate that password immediately and invalidate existing sessions by rotating JWT_SECRET. This signs everyone out. Editing this file does not change any database account.
