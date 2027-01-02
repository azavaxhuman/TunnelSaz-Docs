---
title: Server and node
description: A server that is “Unreachable”, “Node service off” or “Reconnect needed”, an install command that gives an error, and a node that does not come up after a reboot.
sidebar:
  order: 1
---

You see each server's status on the “Servers” page. This status shows whether the panel reaches that server's node. Remember that the panel connects to the node, not the other way around, and tunnels work without the panel too. So a server that is disconnected in the panel usually still has its tunnels on. If you do not know what a node is, first read [What is a node?](../../what-is-a-node/).

## The server is “Unreachable”

**Symptom:** on the “Servers” page, “Unreachable” appears next to the server, and its explanation is: “The server is not reachable (network filtering or the server being off). Tunnels probably still work.”

**Why it happens:**

1. The path from the panel server to this server's node port is closed. Usually this server's firewall has closed the node port, or filtering between the two countries blocks it.
1. The server is off or its internet is disconnected.
1. The server's address in the panel is wrong, or the server's IP has changed.

**What to do:**

1. On the panel server, run this command. Replace `IP_KHAREJ` with this server's address and `28443` with its node port. The node port is shown on that server's page in the panel.

   ```sh
   nc -vz -w 5 IP_KHAREJ 28443
   ```

   If you see `succeeded`, the path is open. The panel checks the servers once every 10 seconds and reconnects on its own. If you see `timed out`, go to step 2. If you see `refused`, the server is on but the node is not on that port. See step 3.

1. Sign in to the server itself and check its firewall:

   ```sh
   sudo tunnelsaz-node firewall
   ```

   If a line like `port 28443/tcp (node API) is not open in ufw` appears, run the command written at the end of that line, for example:

   ```sh
   sudo ufw allow 28443/tcp
   ```

   Opening the node port for everyone is not dangerous, because the node talks only to a panel that has its own certificate. If the server firewall is in the hosting company's panel, open this port there.

1. On that same server, see whether the node is on:

   ```sh
   sudo tunnelsaz-node status
   ```

   The `Node:` line must be `active` and `API port:` must be the same port shown in the panel. If it is not `active`, see the [“Node service off”](#the-server-has-node-service-off) section.

1. If the server cannot reach the internet even from inside itself, or you cannot sign in with `ssh` at all, turn the server on or restart it from the hosting company's panel.

1. If the server's IP has changed, click “Edit” for that server in the panel and write the new address.

**How to know it worked:** about 10 seconds later the server's status on the “Servers” page becomes “Connected”. If not, refresh the page.

:::note[When the direct path to the server is closed]
If filtering between the two countries does not let the panel server reach the node port directly, the panel can reach that server through a proxy or a config. This setting is in that server's “Edit” window, under “Panel connection proxy”. If this proxy does not work, the server status becomes “Proxy error”.
:::

## The server has “Node service off”

**Symptom:** the server status is “Node service off”: “The server is reachable, but the node service is off. Tunnels may still be working.”

**Why it happens:** the server is on and the panel reaches it, but the node program is not running. Usually someone stopped it, or it did not come up after an error.

**What to do:** turn the node on on that same server and see its log:

```sh
sudo systemctl enable --now tunnelsaz-node
sudo tunnelsaz-node logs -n 50
```

If you see an error with `error` in the log that repeats again and again, send it to [Support](../#get-help).

**How to know it worked:** `sudo tunnelsaz-node status` says `active` on the `Node:` line, and about 10 seconds later the server becomes “Connected” in the panel.

## The server has “Reconnect needed”

**Symptom:** the server status is “Reconnect needed”: “The connection was made but the node rejected authentication (for example the node was reinstalled). Reconnect the node.”

**Why it happens:**

1. The node on this server was reinstalled and no longer has this panel's certificate.
1. You reinstalled the panel and did not restore the previous panel's backup. The new panel does not have the previous panel's key.
1. The node has connected to another panel.

**What to do:** on that server's page, click “Reconnect”. The panel creates a new install command that has `--force`. Run this command on that same server and then click “Connect” in the window. Tunnel settings stay in the panel, and after connecting the panel sends them to the node again.

If the node is connected to another panel, this action makes that panel lose its access to this server.

**How to know it worked:** the server status becomes “Connected” and that server's tunnels get a new status on the “Tunnels” page.

## The server has “Incompatible version”

**Symptom:** the server status is “Incompatible version”: “The node version is not compatible with this panel. If the node is older, update it, and if it is newer, update the panel.”

**Why it happens:** you updated the panel but this server's node is still the previous version, or the other way around, you manually updated the node to a version newer than the panel.

**What to do:** if the panel is newer, update the node from that server's page. See [Update nodes](../../maintenance/#update-the-nodes). If the node is newer, update the panel.

**How to know it worked:** the server status becomes “Connected”.

## The node install command has expired

**Symptom:** you see one of these:

- Under the install command in the panel: “The install command has expired. Create a new install command.”
- In the server terminal, after running the install command:

  ```text
  error: the pairing token has expired; create a new install command in the panel
  ```

- After clicking “Connect” in the panel: “The pairing token has expired. Create a new install command.”

**Why it happens:** each install command has a one-time token that works only until the “Install command validity” time runs out. Its default is one hour. If you run the command later, or this time runs out between installing and clicking “Connect”, the token is no longer accepted.

**What to do:** on the “Servers” page or that server's page, click “New install command”. Copy the new command in full and run it on that same server. Then click “Connect” in the panel without delay.

**How to know it worked:** at the end the terminal writes `TunnelSaz node installed and listening on port 28443.`, and after “Connect” the server status becomes “Connected”.

## The node install command gives an error

**Symptom:** the node install command in the terminal ends with one of these errors. Any error that ends with `Nothing was installed.` means nothing was installed on the server, and after you fix the problem you can run the same command again.

**Why it happens and what to do:**

| Message you see | Meaning | What to do |
| --- | --- | --- |
| `The openssl command is missing on this server.` | The `openssl` program is needed to verify the signature and is not on the server. | Run `sudo apt install openssl` and run the install command again. |
| `The node package could not be downloaded from GitHub.` | The server cannot reach GitHub, or the download was cut. This happens a lot on Iran servers. | Run the same command again and the download goes on from where it stopped. If it still fails, try the “Panel command” tab, which gets the file from the panel itself, or the “Offline” tab. See [Install node and connect to the panel](../../install-node/). |
| `The node package is damaged or incomplete.` | The package file is incomplete or damaged. | Run the command again to download the package from the start. In the offline install, send the package to the server again. |
| `The signature of the node file is not valid.` or `The node file is not the file that was signed.` | The file that arrived is not the official file. Maybe the download was incomplete, or someone changed it on the way. | Run the command one more time. If the same thing happens again, install from another tab and tell support. |
| `The node file is not for this server's architecture.` | In the offline install you downloaded a file for another architecture. | Run `uname -m` on the server. `x86_64` means the `amd64` file and `aarch64` means the `arm64` file. |
| `The node file's version is not the panel's version.` | The node file is not the same version as the panel. | Download the node file from the “Offline” tab of this panel, not from somewhere else. |
| `Put the node package (.tar.gz), or the node file and its signature file (.release), in this folder` | In the offline install, the node package is not in the folder where you run the command. | Use `ls` to see that `tunnelsaz-node-...tar.gz` is there, and run the command in that folder. |
| `error: port 28443 is already in use by another program; choose a free port with --port …` | Another program on this server has taken the node port. | In the panel, click “Edit” for that server, change the “Node port”, and then click “New install command”. |
| `error: systemd is required but is not running on this server` | The server has no `systemd`. Usually cheap container-based servers are like this. | Set the server's operating system to a normal Ubuntu or Debian, or get another server. |
| `error: this node is already paired with a panel; run install with --force to pair it again …` | This server is already connected to a panel. | If you want it to connect to this same panel again, click “Reconnect” on that server's page. Its command already has `--force`. |

**How to know it worked:** at the end the terminal writes `TunnelSaz node installed and listening on port …`. Then click “Connect” in the panel.

## The node did not come up after the server reboot

**Symptom:** after the server reboots, the server stays “Unreachable” or “Node service off” in the panel, or that server's tunnels do not work.

**Why it happens:**

1. If only the paid plan tunnels are off, usually there is no problem. After a reboot these tunnels wait for the first new online check, which the node gets only through the panel. Until the panel reaches this server, they do not turn on. See [Tunnels work without the panel too](../../what-is-a-node/#tunnels-also-work-without-the-panel).
1. The node service is not set to start automatically. For example, someone ran `disable` on it.
1. The node gave an error when starting.

**What to do:** on that same server:

```sh
sudo systemctl enable --now tunnelsaz-node
sudo journalctl -u tunnelsaz-node -b -n 50
```

The first command turns the node on and also leaves it on for later reboots. The second command shows the last 50 lines of the node log from this same start. If the server is “Unreachable” in the panel, also see the [The server is “Unreachable”](#the-server-is-unreachable) section.

**How to know it worked:** `sudo systemctl is-enabled tunnelsaz-node` says `enabled`, the server becomes “Connected” in the panel, and a few seconds later the tunnels become “Active”.

## Next step

If the servers are “Connected” but a tunnel does not work, see [Tunnel troubleshooting](../tunnels/).
