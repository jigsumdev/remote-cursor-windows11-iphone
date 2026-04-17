# Install on the Windows 11 Pro PC

[← Back to README](../README.md)

## What to install

Install:

- **Tailscale for Windows**
- Keep **Cursor Desktop** installed as usual

You do **not** need to install a separate RDP server package. Windows 11 Pro includes the Remote Desktop host capability.

## Step-by-step

### 1. Confirm the edition

On the PC:

**Settings → System → About → Windows specifications → Edition**

Confirm the edition is **Windows 11 Pro**.

### 2. Install Tailscale for Windows

Download and install Tailscale from the official Tailscale Windows install page.

### 3. Sign in to Tailscale

Use the identity provider and account you want to keep for your personal tailnet.

### 4. Give the PC a clear name

In the Tailscale admin console, rename the machine to something obvious such as:

`home-cursor-pc`

### 5. Keep the PC available when away

For reliable remote access, make sure the PC will be:

- powered on
- connected to the internet
- not sleeping during the times you may need it

### 6. Optional but recommended: use Ethernet

For smoother remote work, use wired Ethernet on the home PC if possible.

## Notes

- Windows Home can act as an RDP **client**, but not as an RDP **host**.
- Your target machine needs to be Windows **Pro** or another host-capable edition.

## References

- Microsoft Support: How to use Remote Desktop  
  https://support.microsoft.com/en-us/windows/how-to-use-remote-desktop-5fe128d5-8fb1-7a23-3b8a-41e636865e8c
- Microsoft Learn: Enable Remote Desktop on your PC  
  https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access
- Tailscale Docs: Install Tailscale on Windows  
  https://tailscale.com/docs/install/windows
