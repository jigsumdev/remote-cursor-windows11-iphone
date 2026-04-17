# Security best practices

[← Back to README](../README.md)

## Core rules

### 1. Never expose RDP directly to the internet

Do **not** port-forward TCP 3389 from the router to the Windows PC.

### 2. Keep NLA enabled

Network Level Authentication should remain enabled unless you have a specific compatibility reason not to use it.

### 3. Use strong account security

Use:

- a strong, unique Windows password
- MFA on the Tailscale identity provider
- passkeys if you prefer them and your identity provider supports them

### 4. Limit who can log in remotely

Only the Windows account you actually need should be permitted in **Remote Desktop users**.

### 5. Turn on Tailscale device approval

This makes newly joined devices require approval before they can participate in the tailnet.

### 6. Restrict the Windows Firewall rule if you want extra protection

Allow inbound RDP only from:

- the Tailscale CGNAT range `100.64.0.0/10`, or
- your specific iPhone Tailscale IP

### 7. Keep everything updated

Update:

- Windows
- Cursor
- Tailscale
- Windows App
- iPhone iOS

### 8. Prefer a non-admin Windows account for daily remote use

Using a standard account lowers risk if the session is ever compromised.

### 9. Physically secure the PC and the iPhone

The best network setup still fails if the devices themselves are not well protected.

## Recommended hardened setup

This is the target state:

- private VPN path only
- no public RDP exposure
- NLA enabled
- MFA enabled on Tailscale sign-in
- device approval enabled
- limited Windows users allowed for RDP
- optional firewall remote-IP restriction to Tailscale

## References

- Microsoft Learn: Enable Remote Desktop on your PC  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access
- Microsoft Learn: Allow access to your PC from outside your PC’s network  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-outside-access
- Microsoft Learn: Windows Firewall rules recommendations  
  https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules
- Tailscale Docs: Device approval  
  https://tailscale.com/docs/features/access-control/device-management/device-approval
- Tailscale Docs: Identity providers, MFA, and passkeys  
  https://tailscale.com/docs/integrations/identity
