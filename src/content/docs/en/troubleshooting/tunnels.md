---
title: Tunnel
description: A tunnel that stays “Starting”, has “Error” or “Port is taken”, is “Disconnected” or cannot see the target address, and a healthy tunnel that a user cannot connect to.
sidebar:
  order: 2
---

On the “Tunnels” page, open a service's details. Each tunnel's card shows two things separately:

- **Run status** on the source server and the destination server: “Active”, “Standby”, “Starting”, “Error”, “Port is taken” or “Stopped”. This says whether the tunnel program is on or not on that server.
- **Health:** “Healthy”, “Disconnected”, “Target address unreachable”, “Checking” or “Health not measured”. This says whether traffic actually passes through the tunnel and reaches the target address.

A tunnel can be “Active” but “Disconnected”. That means the program is on, but the two ends of the tunnel cannot reach each other. So first see which of the two has the problem.

If the card shows “The tunnel failed to run on the server:”, the English text under it is the server's own error. This text is usually the most accurate clue. “View log” or “Logs” in the card's menu shows that tunnel's log on both servers.

## The tunnel stays in “Starting”

**Sign:** the tunnel status on one of the two servers stays “Starting” for more than a minute or two.

**Why it happens:** “Starting” means the node has turned on the tunnel program but the setup work is not finished yet. For most tunnels this takes only a second or two. Tunnels that create something in the Linux kernel before starting, such as GRE and IPIP, or that set their own firewall rule before starting, take a bit longer. If this step gets stuck, the tunnel stays here. If the tunnel program keeps closing and starting again, the status becomes “Error”, not “Starting”.

**What to do:**

1. In the tunnel card's menu, click “Refresh status”. Maybe the fresh status has not arrived yet.
1. See the tunnel log with “Logs”. If there is an error, follow that.
1. Click “Restart” from the card's menu and choose the same server where the tunnel is stuck. Restart does not change any setting and only runs the tunnel program again.
1. If it is still stuck, on that server see the status of the TunnelSaz programs:

   ```sh
   systemctl list-units 'tunnelsaz-*' --all
   ```

   Each tunnel has a `tunnelsaz-tunnel-…` line. The line that has `activating` in the third column is the stuck tunnel. Send this output to [Support](../#get-help).

**How to know it is fixed:** the tunnel status on both servers becomes “Active” or “Standby”.

## The tunnel has “Error”

**Sign:** the tunnel status on one of the two servers is “Error”, and the card shows “The tunnel failed to run on the server:”.

**Why it happens:**

1. The tunnel program turns on and closes immediately. The node turns it on again every 2 seconds, and as long as closing continues, the status stays “Error”. The reason is usually in the tunnel log: a setting that does not match the server, for example an IPv6 address on a server that has no IPv6.
1. The engine file on the server does not match the recorded file, and the node does not run it.
1. There is already a program on the server with the same tunnel service name that TunnelSaz did not create. The node does not touch it, and the error text is: `tunnelsaz-tunnel-… exists and is not managed by TunnelSaz`.

**What to do:**

1. Read the error text on the card and the tunnel log.
1. If the error is about a setting, click “Edit this tunnel” on the card and fix that.
1. If the error is about the engine file, it means the engine file on the server has changed. Do not replace anything yourself, and send the error text to [Support](../#get-help).
1. If the error is `not managed by TunnelSaz`, delete that old service from the server. If you do not know where it came from, ask support before deleting it.

**How to know it is fixed:** the status becomes “Active” and the error text goes from the card.

## “Port is taken”

**Sign:** the tunnel status is “Port is taken”. The card shows an error like this:

```text
port 8080/tcp is in use by another program
```

If the Telegram alert is on, a message like this also arrives: “Tunnel 1 (rathole/tcp): port 8080 is taken by another program.”

**Why it happens:** before turning on each tunnel, the node tests its ports. If another program on the same server has taken one of those ports, it does not turn the tunnel on. This port can be one of the service's ports on the source server, or the tunnel's control port. The other program is usually one of these:

1. A web server or another panel on the same port, for example nginx on `443`.
1. A tunnel or program you built before TunnelSaz with another tool that is still on.
1. Another service in this same panel that has the same port.

If the error is `address … is not on this server`, the problem is not the port. It means the address you gave to listen on does not exist on this server.

**What to do:**

1. On that server, see which program has taken the port. Replace `8080` with the number from the error:

   ```sh
   sudo ss -ltnup 'sport = :8080'
   ```

   The last column shows the program name, for example `users:(("nginx",pid=812,fd=6))`. If the output has only the header line, nobody has taken the port right now, and the tunnel turns on by itself on its next check.

1. Choose one: turn that program off, or change the port in TunnelSaz. The service ports are changed in the “Edit service” window and the control port in “Edit tunnel”.

**How to know it is fixed:** the node tries again every 30 seconds. So at most about 30 seconds after the port is freed, the tunnel becomes “Active” by itself. If you are in a hurry, click “Refresh status”.

## The tunnel is “Disconnected”

**Sign:** the run status on both servers is “Active”, but the tunnel health is “Disconnected”. Under it is this explanation:

> The source server “…” sends a message to the destination server “…” through the tunnel every 5 seconds and gets no answer. See the tunnel log on both servers.

And sometimes the line “Last error … connecting to …” is also shown.

**Why it happens:** the two ends of the tunnel cannot reach each other. That means the program on one side cannot connect to the other side's control port, or it connects but traffic is lost on the way. In order of likelihood:

1. **The control port is not reachable.** The firewall of the server where the control port is open has closed it, or the filter between the two countries blocks this port or this protocol. In a direct tunnel the control port is open on the destination server, and in a reverse tunnel on the source server. The tunnel card shows its number under “Control port”.
1. **The protocol is blocked.** The port is open, but the network blocks this kind of traffic. For example UDP is limited on some paths, and QUIC, KCP, Hysteria and WireGuard tunnels need it.
1. **The settings of the two sides do not match.** For example, after “New key”, one of the two servers has not gotten the new setting yet, because it is “Unreachable” in the panel.

**What to do:**

1. Check that both servers are “Connected” on the “Servers” page. If not, first see [Server and node](../servers/).
1. From the server that starts the connection, check the control port. Replace `2333` with the tunnel's control port.

   In a direct tunnel, run it on the source server (Iran) and replace `IP_KHAREJ` with the destination server's address:

   ```sh
   nc -vz -w 5 IP_KHAREJ 2333
   ```

   In a reverse tunnel, run it on the destination server (foreign) and replace `IP_IR` with the source server's address:

   ```sh
   nc -vz -w 5 IP_IR 2333
   ```

   `timed out` means the path is closed. This command gives a correct answer only for a TCP control port.

1. On the server where the control port is open, see the firewall. If ufw is on, open the port. For a UDP control port, write `udp` instead of `tcp`:

   ```sh
   sudo ufw allow 2333/tcp
   ```

   The page of that server in the panel, when a firewall is on, shows a box titled “On “…”, firewall … is active” and lists all the ports you must open. The panel does not change the firewall itself.

1. If the port is open and it is still disconnected, maybe the filter blocks this kind of tunnel. With [Tunnel Finder](../../tunnel-finder/), try several tunnel types between these same two servers and add a tunnel that works to the service.

**How to know it is fixed:** after 2 correct answers in a row, meaning about 10 seconds, the tunnel health becomes “Healthy”.

## “Target address unreachable”

**Sign:** the tunnel is “Active” but its health is “Target address unreachable”. Its explanation is:

> The destination server “…” connects to … every 5 seconds and gets no answer. The tunnel itself is up; check that the destination app is on and that the destination server can reach this address.

When the target address is on the destination server itself, the panel usually tells the cause as well: either no program is listening on that port, or the program listens only on another address. Correct the address or port with “Edit the target address” in the same message.

**Why it happens:** the tunnel itself is healthy, but the app that traffic should finally reach does not answer. In order of likelihood:

1. The app on the destination server is off. In panels such as 3x-ui, the panel page can open and the inbound can be enabled while the Xray core has stopped. Check the Xray status on the first page of that panel.
1. The app listens on another address or port. For example it is on `127.0.0.1:8080`, but you wrote `8081` in the service.
1. The target address is another server, and the destination server cannot reach it.

**What to do:** on the destination server, test the app itself. Replace `127.0.0.1` and `8080` with the service's “Target address” and “Target port”:

```sh
curl --max-time 5 http://127.0.0.1:8080/
```

If any answer comes, even an error page, the app is on. If `Connection refused` comes, the app is not on this port. With this command, see which ports the app listens on:

```sh
sudo ss -ltnp
```

An app that is not HTTP, for example a VPN server, does not give a correct answer to `curl`. For it, run `nc -vz -w 5 127.0.0.1 8080` instead of `curl`.

**How to know it is fixed:** a few seconds after the app turns on, the tunnel health becomes “Healthy”.

## “Health not measured”

**Symptom:** the tunnel or forward is “Active”, but instead of “Healthy” or “Disconnected” it says “Health not measured”.

This is not an error, and the tunnel may be working perfectly well. There is just no way for the panel to be sure. Instead of guessing, it tells you so.

**Where it happens:** only in two cases, both when the protocol is UDP only:

- A Kernel Forward tunnel whose target address is not on the destination server itself but on a third server.
- A [port forward](../../port-forward/).

**Why it cannot be measured:**

1. **Nobody on the other side can answer us.** A check is like asking “are you there?” and hearing “yes”. In other tunnels, our node on the destination server gives that answer. In these two cases, the packets go straight to an address where no TunnelSaz node is installed.
1. **UDP itself never confirms delivery.** With TCP, the two sides greet each other before any data, like a phone call that somebody has to pick up. So even without a node you can tell that the app is running. UDP is like dropping a letter in a mailbox: the sender never learns whether it arrived.
1. **UDP apps do not answer strangers.** WireGuard, for example, deliberately leaves a message without the right key unanswered. So when no answer comes, three things look the same from outside: the app is off, the app is on but silent, or the network dropped the packet.

This limit comes from UDP itself, and no other tool can get a definite answer from outside either.

**What to do:**

1. Connect with the user's own app. This is the most reliable test.
1. Look at “Download” and “Upload”. If both go up, the app's answers are coming back. If only upload goes up, packets leave but no answer arrives.
1. If you want the tunnel to be measured, run the app on the destination server itself or choose another engine. With other engines, the path to the destination server is always checked.
1. If the app also has TCP, set the protocol to “TCP + UDP” so that it is checked over TCP.

## The tunnel is healthy but the user cannot connect

**Sign:** the tunnel is “Active” and “Healthy”, but the user cannot connect to the service from their phone or computer.

**Why it happens:** the health check is from inside the servers themselves. The user connects from outside to the service port on the source server, and the health check does not see this path. In order of likelihood:

1. The source server's firewall, or the firewall of its hosting company, has closed the service port.
1. The user connects to the wrong address or port, for example to the destination server instead of the source server.
1. The service has only TCP or only UDP, but the user's app uses the other one.
1. The destination app accepts the connection but rejects the user, for example because the address or key in the user's config does not match the server.

**What to do:**

1. On the source server, see the firewall:

   ```sh
   sudo ufw status
   ```

   If it is `Status: active` and the service port is not in the list, open it. Replace `443` with the service port:

   ```sh
   sudo ufw allow 443/tcp
   ```

   For a UDP service, run the same with `udp`. If the hosting company also has a firewall, open the port there too.

1. From a computer outside these two servers, for example your own computer, check the service port. Replace `IP_IR` with the source server's address:

   ```sh
   nc -vz -w 5 IP_IR 443
   ```

   In Windows, run the same in PowerShell with `Test-NetConnection IP_IR -Port 443` and look for `TcpTestSucceeded : True`.

1. See the user's config: its address must be the source server and its port must be the service port.

**How to know it is fixed:** the step 2 command gives `succeeded` from outside, and the “24-hour traffic” on the tunnel card goes up.

## Slowness and disconnects

**Sign:** users connect but the speed is low, pages open slowly, or the connection drops every few minutes. Maybe the tunnel health sometimes goes “Disconnected” and “Healthy” again.

**Why it happens:**

1. The path between the two countries is busy at this hour or loses packets. This is the most common reason, and it happens mostly in the busy evening hours.
1. The filter slows this kind of tunnel or cuts its connection every so often.
1. One of the two servers has low bandwidth or a weak CPU.
1. If the service has a backup route and the main tunnel sometimes drops, each switch cuts the open connections once.

**What to do:**

1. From the tunnel card's menu, click “Speed test” and read the result with [Measuring speed and stability](../../performance/).
1. Run the same test again a few hours later. If it is slow only in the busy hours, the problem is the path, not the tunnel.
1. With [Tunnel Finder](../../tunnel-finder/), try several other tunnel types between these same two servers. Add the tunnel that is more stable on this path to the service.
1. If the disconnects come from switches one after another, see the section [A service keeps switching](../failover/#the-service-keeps-switching).

**How to know it is fixed:** the speed test gives close numbers at different hours, and no new switch appears in “Switch history”.

## The tunnel is “Stopped” and shows “Outside the plan”

**Sign:** the tunnel status is “Stopped” and its card shows “Outside the plan”.

**Why it happens:** this tunnel uses a feature or limit that the current license does not have. For example the engine is paid and the plan is Free, or the number of tunnels is more than the plan's limit. If the license was paid and its online check has expired, paid tunnels are stopped the same way.

**What to do:** see the “License” page in the panel and follow [License troubleshooting](../license/).

**How to know it is fixed:** after a correct license becomes active, the tunnel becomes “Active” by itself.

## Next step

If the service has a backup route or load balancing and the problem is the switching between tunnels, see [Backup and load balancing troubleshooting](../failover/).
