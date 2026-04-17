# Troubleshooting

[← Back to README](../README.md)

## Problem: the iPhone cannot reach the PC at all

Check this in order:

1. Is the PC powered on?
2. Is the PC connected to the network?
3. Is Tailscale connected on the PC?
4. Is Tailscale connected on the iPhone?
5. Are both devices in the same tailnet?
6. Are you using the PC’s Tailscale IP or MagicDNS name rather than the public home IP?

## Problem: Tailscale works, but Windows App cannot open the desktop

Check:

- Remote Desktop is enabled on the PC
- the Windows user is allowed to connect
- the firewall rule is not blocking the session
- you entered the correct target name or IP

## Problem: credentials are rejected

Common causes:

- wrong Windows username
- wrong password
- trying to use a Windows Hello PIN as if it were a universal remote credential
- the account is not allowed in Remote Desktop users

## Problem: the connection works, but it is slow

Possible reasons:

- the PC is on Wi‑Fi instead of Ethernet
- the iPhone has weak cellular or poor Wi‑Fi
- the Tailscale path is **relayed** instead of **direct**
- another VPN or network policy is interfering
- the remote desktop session is pushing a high-resolution desktop over a weak link

## Problem: the PC name does not resolve

Use the **Tailscale IP** instead of the name.

This is often the fastest way to separate a name-resolution problem from a networking problem.

## Problem: it only works while at home

This usually means one of these:

- Tailscale is not connected when outside the house
- you accidentally configured the session against a LAN IP instead of the Tailscale IP
- the PC went to sleep when you left

## Problem: keyboard behavior is odd on iPhone

Windows App on iOS has its own keyboard mappings. Third-party hardware keyboards are supported, but third-party software keyboards are not supported.

## Best pre-travel test

Before you depend on the setup:

1. Leave the PC on at home.
2. Disconnect the iPhone from home Wi‑Fi.
3. Use cellular data.
4. Connect Tailscale.
5. Open Windows App.
6. Connect to the saved PC.
7. Open Cursor and verify that typing, scrolling, and file access all work.

## References

- Microsoft Learn: Enable Remote Desktop on your PC  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access
- Microsoft Learn: Remote Desktop clients FAQ  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-pc-connections-faq
- Microsoft Learn: Use keyboard, mouse, touch, and pen in Windows App  
  https://learn.microsoft.com/en-us/windows-app/input-keyboard-mouse-touch-pen
- Tailscale Docs: Connection types  
  https://tailscale.com/docs/reference/connection-types
