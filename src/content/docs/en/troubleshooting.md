---
title: Troubleshooting
description: First find which part is broken, then go to the page for that problem.
---

This page helps you find which part has the problem: servers, tunnel, backup route and load balancing, installation, panel sign-in or license. Each page in this group has four parts for each problem: signs, why it happens, what to do, and how to know it is fixed.

## Where to start?

| What do you see? | Page |
| --- | --- |
| A server on the “Servers” page shows “Unreachable”, “Node service off” or “Reconnect needed”, or the node install command gives an error | [Server and node](./servers/) |
| A tunnel is “Starting”, “Error”, “Port is taken”, “Disconnected” or “Target address unreachable”, or the tunnel is healthy but the user cannot connect | [Tunnel](./tunnels/) |
| A service keeps switching between tunnels, a switch was “Rolled back”, or a tunnel is left out of load balancing | [Backup and load balancing](./failover/) |
| `get.sh`, `install.sh`, or a panel or node update gives a signature or download error | [Installation and update](./install/) |
| The panel page does not open or you cannot sign in | [Panel sign-in](./login/) |
| A tunnel does not run and the “License” page has a warning | [License](./license/) |

:::tip[How do I know if one server can reach another server's port?]
We use this command a lot on these pages. Run it on the server that starts the connection. Replace `IP_KHAREJ` with the other server's IP and `28443` with the port you want to check.

```sh
nc -vz -w 5 IP_KHAREJ 28443
```

If you see `succeeded` or `open` in the output, the path is open. `timed out` means something on the way is blocking the connection: a firewall or a filter. `refused` means you reached the server but no app is behind that port. If `nc` is not installed, first run `sudo apt install netcat-openbsd`. This command checks only TCP and does not give a reliable answer for a UDP port.
:::

## See the logs of both servers

A log is a notebook in which each program writes its work and errors. On the “Tunnels” page, open a service's details and click “Logs” on the tunnel card, or see the log of each part in the “Logs” menu ([Logs and support bundle](../logs/)). The source server log and the destination server log are separate, so read both, because the error usually appears on only one side. Note the error time next to the message you see in the panel.

See the node's own log on each server with this command on that server:

```sh
sudo tunnelsaz-node logs -n 50
```

If you need to send output or a picture to someone, cover passwords, tokens, IPs and customer information before sending.

## Get help

If the problem is not solved, in the [@Tunnelsazbot](https://t.me/Tunnelsazbot) bot click “Support” and write the problem. You can also send a picture or one file up to 20 MB. If support asks for a log file, the panel owner creates a support bundle on the “Logs” page, which has the versions, the status of servers and services, and the recent logs. The panel keeps the bundle under 20 MB, so it is usually sent this way. If the panel says the bundle is more than 20 MB even without the server logs, write that to support in the bot.

## Next step

If the connection is up but speed or stability has a problem, see [Measuring speed and stability](../performance/).
