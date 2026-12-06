# Security implementation notes

## Changes already applied
- WhatsApp links opened with `noopener,noreferrer` in the landing page script.
- Review author rendering now uses DOM text nodes instead of `innerHTML`.
- Payment checkout WhatsApp URLs use a fixed `wa.me` host and fixed phone number; message text is encoded.
- RMZ payment embed was left untouched.

## Hosting security headers (pending hosting access)
Do not apply an enforcing Content-Security-Policy until the page is tested with RMZ and its dependencies. The pages currently use inline event handlers/scripts, Google Fonts, Cloudinary images, Lucide from unpkg, and RMZ. A CSP that omits these dependencies may break checkout.

Start with a CSP **Report-Only** header in the hosting control panel (not a meta tag), then review browser console violations and gradually restrict sources. Suggested initial policy to evaluate (not yet applied; adjust after testing):

```
default-src 'self';
img-src 'self' https://res.cloudinary.com data:;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com;
script-src 'self' 'unsafe-inline' https://embed-js.rmz.gg https://unpkg.com;
connect-src 'self' https://*.rmz.gg;
frame-src 'self' https://*.rmz.gg;
base-uri 'self';
object-src 'none';
```

This is only a starting point and must be tested/adjusted for RMZ's actual payment flow. Do not enable enforcement based solely on this note.

## HTTPS (pending hosting access)
Enforce HTTPS at the hosting layer once deployed, and verify that both the main page and checkout redirect to HTTPS. Do not add a speculative .htaccess redirect while the host and deployment path are unknown.

## GitHub repository security (pending settings access)
In GitHub repository Settings:
- Enable Dependabot alerts and security updates, if available.
- Enable secret scanning and push protection, if available for the repository plan.
- Protect `main`: require pull requests, block force pushes and deletions, and require status checks only after checks exist and are verified.

These settings were not changed from this code-only session.

## Dependency review
Lucide is pinned to 0.456.0; runtime availability, icon compatibility and SRI hash remain to be verified before declaring dependency hardening complete. RMZ official embed is unchanged; do not pin or replace it without provider guidance. Google Fonts and Cloudinary remain external dependencies. Review CSP in report-only mode before enforcement.
