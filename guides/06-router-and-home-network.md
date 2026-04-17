# Router and home-network requirements

[← Back to README](../README.md)

## Main rule

Do **not** expose RDP directly to the public internet.

That means:

- do **not** forward TCP **3389** to the PC
- do **not** connect to your home public IP in Windows App for this setup

## What you actually need

For the recommended design, you usually only need:

- normal outbound internet access from the home PC
- normal outbound internet access from the iPhone
- a stable home internet connection
- the PC powered on and online

## What you usually do not need

In most home setups with Tailscale, you do **not** need:

- public port forwarding for Tailscale
- a static public IP
- Dynamic DNS
- a VPN server on the router

## Performance tips

### Use Ethernet on the home PC

Wired Ethernet improves consistency and usually reduces lag and packet loss compared with Wi-Fi.

### Avoid blocked UDP where possible

Tailscale works best when devices can make direct UDP connections. If UDP is blocked, the connection can still work through relays, but may be slower.

### Optional router tweak for better direct connectivity

On some home routers, enabling **UPnP** or **NAT-PMP** can improve the chance of a direct connection for Tailscale.

This is optional, not required.

## What Microsoft recommends for outside access

Microsoft says outside-the-home access can be done either with:

- port forwarding, or
- a VPN

Microsoft also warns that opening the PC directly to the internet is **not recommended** and says a VPN is preferable.

## Safe home-network model

Use this model:

- RDP available on the Windows PC
- access only over the private Tailscale path
- no public router exposure of port 3389

## References

- Microsoft Learn: Allow access to your PC from outside your PC’s network  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-outside-access
- Tailscale Docs: Firewall ports FAQ  
  https://tailscale.com/docs/reference/faq/firewall-ports
- Tailscale Docs: Connection types  
  https://tailscale.com/docs/reference/connection-types
