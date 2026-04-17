# Architecture overview

[← Back to README](../README.md)

## Recommended architecture

Use this path:

**iPhone XR** → **Tailscale on iPhone** → **private encrypted VPN path** → **Tailscale on the Windows 11 Pro PC** → **Windows Remote Desktop host** → **Windows App on iPhone** → **Cursor Desktop on the PC**

## Why this architecture is the best fit

This design matches your constraints:

- It controls **your own home Windows 11 Pro PC**.
- It uses **Cursor installed locally on that machine**.
- It does **not** expose RDP directly to the public internet.
- It is simpler than running a traditional VPN server on the router.
- It usually works from almost anywhere without special ISP or router requirements.

## Why use a VPN at all?

Microsoft states that if you need to connect from outside the local network, you have two options: **port forwarding** or **a VPN**. Microsoft also warns that exposing the PC directly to the internet is **not recommended** and says a VPN is preferable.

That is why the architecture uses:

- **VPN for transport and access control**
- **RDP only inside that private VPN path**

## Why Tailscale for the VPN layer?

For home use, Tailscale is the easiest secure VPN option because:

- it gives each device a stable private VPN identity
- it usually does **not** require inbound firewall changes
- it supports device approval, MFA, and passkeys through its identity model
- it tries to build a **direct** peer-to-peer path for better performance
- it can fall back to a secure relay path if direct connectivity is not possible

## Why Windows App for the client?

Microsoft’s current client for iOS/iPadOS is **Windows App**. It supports connecting to a **remote PC** from iPhone and iPad.

## Why this is better than exposing RDP directly

Public RDP exposure means the machine is reachable from the internet. Even when secured with strong credentials, it increases attack surface and requires more careful perimeter control.

This design keeps RDP private by making the iPhone behave like it is on the same trusted network as the home PC.

## What this architecture does not do

It does **not**:

- create a cloud VM
- copy Cursor into the cloud
- require public port forwarding for 3389
- require a static public IP or Dynamic DNS in the recommended setup

## References

- Microsoft Learn: Enable Remote Desktop on your PC  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access
- Microsoft Learn: Allow access to your PC from outside your PC’s network  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-outside-access
- Microsoft Learn: Get started with Windows App to connect to devices and apps  
  https://learn.microsoft.com/en-us/windows-app/get-started-connect-devices-desktops-apps
- Tailscale Docs: Firewall ports FAQ  
  https://tailscale.com/docs/reference/faq/firewall-ports
- Tailscale Docs: Connection types  
  https://tailscale.com/docs/reference/connection-types
