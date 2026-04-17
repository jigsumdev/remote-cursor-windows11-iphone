# Connect from the iPhone XR using Windows App

[← Back to README](../README.md)

## Goal

Use the iPhone XR to reach the home PC over Tailscale, then start a Windows desktop session in Microsoft Windows App.

## Add the PC in Windows App

### 1. Connect Tailscale first

Open **Tailscale** on the iPhone and make sure it is connected.

### 2. Open Windows App

Launch **Windows App**.

### 3. Add a new PC connection

Tap:

- **+**
- **PC connection**

### 4. Enter the PC name

In **PC NAME**, enter either:

- the PC’s **Tailscale IP** (`100.x.y.z`), or
- the PC’s **MagicDNS / device name**

### 5. Choose how to handle credentials

For **USER ACCOUNT**, you can either:

- choose **Ask when required**, or
- save the account if you are comfortable doing so on this personal iPhone

### 6. Add a friendly name

Optional but useful:

`Home Cursor PC`

### 7. Save the connection

Tap **Save**.

## Connect while away from home

When you are remote:

1. Open **Tailscale** and connect.
2. Confirm the PC is online.
3. Open **Windows App**.
4. Tap the saved PC.
5. Enter the Windows credentials if prompted.
6. Wait for the remote desktop session to open.
7. Launch or use **Cursor Desktop** on the home PC.

## Practical tip

Before relying on this during travel, test the full workflow from outside your home network:

- disable Wi‑Fi on the iPhone
- use cellular data
- connect Tailscale
- then open Windows App and connect

## References

- Microsoft Support: How to use Remote Desktop  
  https://support.microsoft.com/en-us/windows/how-to-use-remote-desktop-5fe128d5-8fb1-7a23-3b8a-41e636865e8c
- Microsoft Learn: Get started with Windows App to connect to devices and apps  
  https://learn.microsoft.com/en-us/windows-app/get-started-connect-devices-desktops-apps
- Microsoft Learn: Manage user account in Windows App  
  https://learn.microsoft.com/en-us/windows-app/user-account-settings-add-remove-manage
