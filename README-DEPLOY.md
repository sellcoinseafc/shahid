# Nexorasa Shahid — initial CMS / checkout scaffold

## Hosting deployment
- Deploy these files on the Node.js-capable hosting environment; this scaffold is not deployable as static-only hosting.
- In the server directory, install dependencies and run the app.
- Configure environment variables: ADMIN_PASSWORD, SESSION_SECRET, PORT, DATA_DIR. Use a long unique password and session secret.
- Keep the SQLite DATA_DIR outside public web access and make it writable.
- Set HTTPS before production (session cookies use secure mode when NODE_ENV=production).
- Do not expose RMZ payment success as paid based on browser messages alone. The event endpoint is intentionally disabled pending confirmation of the official RMZ integration event and verification method.

## Current status
- The product-page layout/style is left untouched; checkout buttons navigate to payment.html.
- payment.html contains a minimal order summary and RMZ Embed trigger.
- Admin CMS JSON is stored server-side in SQLite; initial admin UI is JSON-based.
- Orders and payment verification are not yet activated.
