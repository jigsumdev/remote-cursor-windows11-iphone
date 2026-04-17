# VPN setup with Tailscale

[← Back to README](../README.md)

## Goal

Create a secure, private network between:

- your iPhone XR
- your Windows 11 Pro home PC

without exposing the PC directly to the public internet.

## Why Tailscale is the recommended VPN here

Tailscale is a practical fit for home use because:

- most users do **not** need to open firewall ports for it
- it assigns a stable private VPN IP to each device
- that VPN IP remains constant across network changes
- it supports **MagicDNS**, which lets you reach a device by name instead of IP
- it prefers direct peer-to-peer connections and falls back to relays only when needed

## Step-by-step

### 1. Install Tailscale on the Windows PC

Install Tailscale on the home PC and sign in.

### 2. Install Tailscale on the iPhone XR

Install Tailscale on the iPhone and sign in with the same account or tailnet.

### 3. Confirm both devices appear in the admin console

Open the Tailscale admin console and verify that both devices are visible.

### 4. Rename the home PC

Rename the PC to something easy to remember, for example:

`home-cursor-pc`

### 5. Keep MagicDNS enabled

MagicDNS is enabled by default and is recommended. It lets you connect by device name instead of memorizing an IP address.

### 6. Record the device identity you will use in Windows App

Use either:

- the PC’s **Tailscale IP** (`100.x.y.z`), or
- the PC’s **MagicDNS name**

### 7. Turn on security controls in Tailscale

Enable:

- MFA through your identity provider
- passkeys if supported by your identity provider and preferred by you
- device approval in the Tailscale admin console

## Performance note

Tailscale prefers **direct UDP** connections because they are usually faster and lower-latency than relayed ones. If direct connectivity is blocked, Tailscale can still work through **DERP relays**, but performance may be worse.

## Optional verification

Before leaving home, test this sequence while on cellular data:

1. Turn off Wi-Fi on the iPhone.
2. Open Tailscale and connect.
3. Confirm the home PC appears online.
4. Proceed to Windows App.

## References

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
