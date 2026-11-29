# Nexorasa — Server deployment preparation

## Scope / isolation
- Repository: sellcoinseafc/shahid
- Deploy as a separate Node.js application and process.
- Use a dedicated application directory, dedicated process name (e.g. nexorasa-shahid), dedicated port selected after server inventory, and a dedicated SQLite data directory.
- Do not modify existing server applications, their directories, processes, databases, ports, reverse-proxy routes, or environment variables.
- This repository has not yet been deployed. These instructions are preparation only.

## Deployment sequence
1. Inspect current Hostinger/server setup, resource capacity, existing project locations, ports, process manager, and reverse proxy.
2. Choose an unused port and deployment directory after inspection.
3. Clone this repository into the dedicated directory.
4. Install dependencies in server/: npm install (prefer npm ci if a lockfile is available).
5. Create server/.env on the server only. Never commit secrets.
6. Set NODE_ENV=production, PORT, ADMIN_PASSWORD, SESSION_SECRET, and DATA_DIR to a private absolute path outside the public/static repository directory.
7. Create the private data directory with restrictive permissions and confirm the service user can write.
8. Start as a separate process and check logs and health manually.
9. Configure a dedicated hostname/subdomain and reverse proxy only after inventory and approval.
10. Enable HTTPS, verify session security and access controls, then test from browser.
11. Back up the SQLite database and test restoration.

## Separation / safety
- Never use the existing projects' directories, databases, secrets, or process names.
- Never use the same port as another app.
- Keep DATA_DIR outside the repository and web document root.
- No payment confirmation based on browser-only signals.
- Current order and RMZ endpoints are placeholders; this scaffold does not process orders or confirm payments.
- Do not expose admin credentials in source files, git commits, or logs.

## Current known scaffold
- Express app and SQLite helper exist in server/.
- Admin password login and content API scaffold exists.
- Order creation and RMZ event routes return placeholder/not implemented responses.
- This guide does not claim deployment, testing, or production readiness.
