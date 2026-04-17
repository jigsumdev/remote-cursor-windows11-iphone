# Cursor Remote Guide

**Use Cursor on your home Windows 11 Pro PC from an iPhone XR — anywhere in the world — without ever exposing Remote Desktop to the public internet.**

A clean, secure, no-port-forwarding setup using Tailscale (for the private VPN) and Microsoft’s Windows App (as the iPhone client). Free, fast, and built on official tools.

---

## The website (recommended)

This guide now ships as a proper website with a visual architecture diagram, step-by-step timeline, interactive security checklist, dark mode, and searchable troubleshooting.

### View it locally

The site is pure static HTML/CSS/JS — no build step, no dependencies.

**Option 1 — open the file directly**

Just double-click `docs/index.html`. It will open in your default browser.

**Option 2 — serve it with a tiny local server** *(recommended, so anchor links and `#section` URLs behave perfectly)*

```bash
# Python 3 (any OS)
cd docs
python -m http.server 8000
# then visit http://localhost:8000
```

```bash
# Or if you have Node.js
cd docs
npx --yes serve .
```

### Deploy it

The `docs/` folder is ready to drop onto any static host.

- **GitHub Pages** — in your repo’s **Settings → Pages**, pick the `main` branch and `/docs` folder. Done.
- **Netlify / Vercel / Cloudflare Pages** — point the project at the `docs/` folder; no build command needed.

---

## What the guide covers

1. **Overview** — the architecture in one diagram, why a VPN beats opening port 3389
2. **Phase 1: Prepare** — confirm Windows 11 Pro, check iOS version, create a Tailscale account
3. **Phase 2: Install apps** — Tailscale + Cursor on the PC, Tailscale + Windows App on the iPhone
4. **Phase 3: Configure Tailscale** — name the PC, copy its Tailscale IP, turn on MFA + device approval
5. **Phase 4: Enable Remote Desktop** — turn it on, keep NLA enabled, pick the allowed user, optionally restrict the firewall to Tailscale-only
6. **Phase 5: Connect from the iPhone** — add the PC in Windows App, save it, sign in
7. **Security checklist** — 10 items you can tick off as you go (progress saved in your browser)
8. **Troubleshooting** — searchable Q&A for the usual suspects
9. **FAQ** — cost, iPad alternative, Windows Home limitation, whether you really need a static IP, etc.

---

## Source markdown guides

The original, long-form markdown versions of each section still live in `guides/` if you prefer reading them directly or want to remix them:

- [01 — Architecture overview](guides/01-architecture-overview.md)
- [02 — Install on the Windows PC](guides/02-install-on-windows-pc.md)
- [03 — Install on the iPhone XR](guides/03-install-on-iphone.md)
- [04 — VPN setup with Tailscale](guides/04-vpn-setup-tailscale.md)
- [05 — Enable and secure Remote Desktop](guides/05-enable-and-secure-rdp.md)
- [06 — Router and home-network requirements](guides/06-router-and-home-network.md)
- [07 — Connect from the iPhone](guides/07-connect-from-iphone.md)
- [08 — Security best practices](guides/08-security-best-practices.md)
- [09 — Troubleshooting](guides/09-troubleshooting.md)
- [10 — iPhone XR limitations](guides/10-iphone-xr-limitations.md)

---

## Project layout

```
cursor-remote-guide/
├── docs/                 ← The website (open docs/index.html)
│   ├── index.html
│   └── assets/
│       ├── style.css
│       └── app.js
├── guides/               ← Source markdown guides (10 files)
├── README.md             ← You are here
└── LICENSE
```

---

## Contributing

Spotted something outdated? Got a router / network quirk worth documenting? Open an issue or a pull request. Keep it specific, link to official docs where possible, and prefer editing the markdown guides under `guides/` (the website is the polished presentation).

## License

[MIT](LICENSE).
