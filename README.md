# Secure remote Cursor setup for a home Windows 11 Pro PC

This guide covers one specific use case: you have a **Windows 11 Pro** home PC running the local **Cursor Desktop** app, and you want to control that exact machine from an **iPhone XR** anywhere in the world without exposing [Remote Desktop](guides/05-enable-and-secure-rdp.md) directly to the public internet. The design keeps things optimized for secure, reliable home use.

The recommended path is **iPhone XR → [Tailscale VPN](guides/04-vpn-setup-tailscale.md) → Windows 11 Pro PC → Windows Remote Desktop host → Cursor Desktop running locally on that PC**. That keeps RDP off the public internet while still letting you use the real desktop, files, apps, and Cursor install on your home machine.

---

## Start here

Review the [architecture overview](guides/01-architecture-overview.md), install [Tailscale on the Windows PC](guides/02-install-on-windows-pc.md) and [Windows App on the iPhone XR](guides/03-install-on-iphone.md), then configure the [VPN with Tailscale](guides/04-vpn-setup-tailscale.md). After that, enable and secure [Remote Desktop on Windows 11 Pro](guides/05-enable-and-secure-rdp.md), confirm the [router and home-network requirements](guides/06-router-and-home-network.md), and [connect from the iPhone XR](guides/07-connect-from-iphone.md). For ongoing operation, apply the [security best practices](guides/08-security-best-practices.md), keep the [troubleshooting guide](guides/09-troubleshooting.md) handy, and review the [iPhone XR limitations](guides/10-iphone-xr-limitations.md).

---

## Quick answer: best overall architecture

For secure home use, the best setup is [Tailscale](guides/04-vpn-setup-tailscale.md) as the VPN layer on both devices, the built-in Windows Remote Desktop host on the Windows 11 Pro PC, and Microsoft **Windows App** on the iPhone XR as the client, all targeting your existing local Cursor Desktop install.

This reaches your own home PC rather than a cloud VM, uses the local Cursor install already on that machine, and avoids exposing **RDP (TCP 3389)** directly to the internet. It is also simpler and more reliable for home use than running a traditional self-hosted VPN server, and usually works without any port forwarding. See the [architecture overview](guides/01-architecture-overview.md) for the full reasoning.

---

## What you need to install

On the Windows 11 Pro PC, you only need **Tailscale for Windows** and your existing **Cursor Desktop** install — no separate RDP server app is required because Windows 11 Pro includes the Remote Desktop host. Full steps are in [install on Windows PC](guides/02-install-on-windows-pc.md).

On the iPhone XR, install **Tailscale** and Microsoft’s **Windows App** from the App Store. Full steps are in [install on iPhone XR](guides/03-install-on-iphone.md).

---

## End-to-end setup summary

Start by confirming the PC edition under **Settings → System → About → Windows specifications → Edition** is **Windows 11 Pro**, then install [Tailscale on both devices](guides/04-vpn-setup-tailscale.md) using the same account so they join the same tailnet.

On the PC, enable Remote Desktop under **Settings → System → Remote Desktop**, leave **Network Level Authentication (NLA)** on, and add the account you will use remotely under **Remote Desktop users** with a strong, unique password — all covered in [enable and secure RDP](guides/05-enable-and-secure-rdp.md). From the Tailscale admin console, record the PC’s **Tailscale IP** (`100.x.y.z`) or its **MagicDNS name**, and do **not** forward port **3389** on the router; see [router and home-network requirements](guides/06-router-and-home-network.md) for the full network expectations.

Then in **Windows App** on the iPhone, tap **+ → PC connection**, enter the Tailscale IP or MagicDNS name, and save. When traveling, open Tailscale on the iPhone, open Windows App, tap the saved PC, sign in with your Windows account, and launch Cursor Desktop on the remote machine. Step-by-step screens are in [connect from iPhone](guides/07-connect-from-iphone.md).

---

## Router and home-network requirements

The recommended setup needs no public RDP exposure, no port forwarding for 3389, and usually no port forwarding at all for Tailscale — just normal outbound internet from the PC and iPhone, ideally with the home PC on Ethernet for best performance. See [router and home-network requirements](guides/06-router-and-home-network.md) for details.

---

## Security checklist

Before relying on the setup, walk through the [security best practices](guides/08-security-best-practices.md) and confirm the following:

- [ ] Tailscale installed on the PC and iPhone
- [ ] MFA or passkeys enabled on the Tailscale identity provider
- [ ] Device approval enabled in Tailscale
- [ ] Remote Desktop enabled on Windows 11 Pro
- [ ] NLA enabled
- [ ] Only the correct Windows user is allowed to connect
- [ ] Strong, unique Windows password in place
- [ ] No router port-forwarding for 3389
- [ ] Optional: Windows Firewall restricted so RDP only accepts Tailscale-sourced connections
- [ ] PC will stay powered on and connected while you are away

---

## Common failure points

If something does not work, use the [troubleshooting](guides/09-troubleshooting.md) section. Most problems come from one of:

- Tailscale is not connected on one side
- the PC is asleep or powered off
- Remote Desktop was not enabled correctly
- the wrong Windows credentials were used
- a Windows Hello PIN was mistaken for the remote sign-in password
- Windows Firewall or another security tool is blocking RDP
- the connection is relayed instead of direct, causing higher latency

---

## iPhone XR limitations

The iPhone XR works for this setup, but the 6.1-inch screen is small for full IDE work, and Cursor is much better with a hardware keyboard even though touch input is supported. Long coding sessions are possible but not as comfortable as on an iPad, laptop, or desktop client — see [iPhone XR limitations](guides/10-iphone-xr-limitations.md) for practical tips.

---

## Final recommendation

For secure, reliable access from anywhere to your actual home Cursor machine, use Tailscale for private VPN access, the Windows Remote Desktop host on the Windows 11 Pro PC, and Windows App on the iPhone XR, with no public RDP exposure and optional firewall hardening so only Tailscale-originated traffic can reach RDP. That is the cleanest balance of security, reliability, and simplicity for a home setup.

---

## Official references

- Microsoft Learn: Enable Remote Desktop on your PC  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access
- Microsoft Learn: Get started with Windows App to connect to devices and apps  
  https://learn.microsoft.com/en-us/windows-app/get-started-connect-devices-desktops-apps
- Microsoft Learn: Manage user account in Windows App  
  https://learn.microsoft.com/en-us/windows-app/user-account-settings-add-remove-manage
- Microsoft Learn: Use keyboard, mouse, touch, and pen in Windows App  
  https://learn.microsoft.com/en-us/windows-app/input-keyboard-mouse-touch-pen
- Microsoft Support: How to use Remote Desktop  
  https://support.microsoft.com/en-us/windows/how-to-use-remote-desktop-5fe128d5-8fb1-7a23-3b8a-41e636865e8c
- Microsoft Learn: Allow access to your PC from outside your PC’s network  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-outside-access
- Microsoft Learn: Windows Firewall rules recommendations  
  https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules
- Microsoft Learn: Windows Hello for Business FAQ  
  https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/faq
- Tailscale Docs: Install Tailscale on Windows  
  https://tailscale.com/docs/install/windows
- Tailscale Docs: Quickstart  
  https://tailscale.com/docs/how-to/quickstart
- Tailscale Docs: Tailscale IP addresses  
  https://tailscale.com/docs/concepts/tailscale-ip-addresses
- Tailscale Docs: Firewall ports FAQ  
  https://tailscale.com/docs/reference/faq/firewall-ports
- Tailscale Docs: Connection types  
  https://tailscale.com/docs/reference/connection-types
- Tailscale Docs: Device approval  
  https://tailscale.com/docs/features/access-control/device-management/device-approval
- Tailscale Docs: Identity providers, MFA, and passkeys  
  https://tailscale.com/docs/integrations/identity
- Apple Support: How to download iOS 18  
  https://support.apple.com/en-ca/104985
- Apple Support: iPhone XR technical specifications  
  https://support.apple.com/en-ca/111868
