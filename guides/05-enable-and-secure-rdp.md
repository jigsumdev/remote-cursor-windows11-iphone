# Enable and secure Remote Desktop on Windows 11 Pro

[← Back to README](../README.md)

## Goal

Turn on Remote Desktop on the home PC, then reduce exposure so it is only reachable through your private VPN path.

## Step-by-step

### 1. Enable Remote Desktop

On the Windows PC:

**Settings → System → Remote Desktop**

Turn on **Enable Remote Desktop**, then confirm.

### 2. Keep Network Level Authentication enabled

Do **not** disable NLA unless you have a very specific compatibility reason and understand the tradeoff.

NLA is recommended because it requires authentication before the remote session is created.

### 3. Add the correct Windows user

In the same Remote Desktop area, open:

**Remote Desktop users**

Add the user account that should be allowed to sign in remotely.

Administrators can connect by default, but using a dedicated non-admin account is usually better for day-to-day access.

### 4. Use a strong, unique Windows password

Make sure the account allowed for remote access has a strong, unique password.

### 5. Do not rely on a Windows Hello PIN for remote sign-in

A Windows Hello PIN is tied to the device on which it is set up. Before traveling, test the connection using the account credentials you will actually use remotely.

### 6. Optional hardening: restrict Windows Firewall to Tailscale-sourced traffic only

This is a good extra layer.

Open:

**Windows Defender Firewall with Advanced Security**

Then:

1. Go to **Inbound Rules**.
2. Find the enabled **Remote Desktop - User Mode (TCP-In)** rule.
3. Open **Properties**.
4. Open the **Scope** tab.
5. Under **Remote IP address**, select **These IP addresses**.
6. Add either:
   - `100.64.0.0/10` for all Tailscale IPv4 addresses, or
   - the specific Tailscale IP of your iPhone for an even tighter rule

This keeps local RDP reachable only from private Tailscale-originated addresses.

## Recommended minimum hardening state

Use this as the baseline:

- Remote Desktop enabled
- NLA enabled
- only one intended Windows user allowed
- strong password set
- no public 3389 forwarding
- optional firewall remote-address restriction to Tailscale

## References

- Microsoft Learn: Enable Remote Desktop on your PC  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access
- Microsoft Learn: Windows Firewall rules recommendations  
  https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules
- Microsoft Learn: Windows Hello for Business FAQ  
  https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/faq
- Tailscale Docs: Tailscale IP addresses  
  https://tailscale.com/docs/concepts/tailscale-ip-addresses
