---
title: Backup and load balancing
description: A service that keeps switching between tunnels, a switch that “Rolled back” or did not happen, and a tunnel left out of load balancing.
sidebar:
  order: 3
---

This page is for services that have [Automatic backup route](../../failover/) or [Load balancing across tunnels](../../load-balancing/). Remember that the source server's node does both, not the panel, and both depend on the health of each individual tunnel. If a tunnel itself is “Disconnected”, first see [Tunnel troubleshooting](../tunnels/#the-tunnel-is-disconnected).

Every change is recorded in the service's “Switch history” with its details: from which tunnel to which tunnel, why, and its result. Most sections of this page start from that history.

## The service keeps switching

**Symptom:** In “Switch history”, “Automatic switch, because the tunnel went down” and “Automatic switch, back to the preferred tunnel” come one after another, and users get a brief disconnect each time. If Telegram alert is on, switch messages arrive one after another.

**Why it happens:**

1. **The main tunnel is not stable.** It works for a few minutes, drops for a few seconds and works again. Each drop takes the service to the backup and restores its health 5 minutes later.
1. **The “Health check” numbers are too sensitive for this path.** For example, “Check interval” is 3 seconds and “Failures before down” is 1. With these numbers, one short delay is enough for the tunnel to count as “Disconnected”.
1. **“Wait before going back to the main tunnel” is short.** The service goes back to the main tunnel early, and since the main tunnel is still not stable, it drops again.

The node spaces two automatic switches of one service at least one minute apart. So constant switching means once every one or two minutes, not every few seconds.

**What to do:** one or more of these, from simple to hard:

1. In “Service mode”, raise “Failures before down”, for example to 5. With a “Check interval” of 5, the tunnel becomes “Disconnected” only when it does not answer for 25 seconds in a row.
1. Increase “Wait before going back to the main tunnel”, for example to 1800 seconds, which is half an hour. Or turn on “Do not go back to the main tunnel after switching to a backup” so the service stays on the backup and you go back yourself whenever you want.
1. Change the “Tunnel order” and put the tunnel that is more stable on this path first. With [Tunnel Finder](../../tunnel-finder/) you can compare several tunnel types between these same two servers.
1. If both tunnels are good and you only want users not to disconnect, try [Load balancing](../../load-balancing/). In load balancing, a broken tunnel is set aside without restarting the tunnels, so connections on healthy tunnels are not touched.

**How to know it is fixed:** A few hours later, “Switch history” shows only a few switches, each with a reason.

## The switch “Rolled back”

**Symptom:** In “Switch history”, a switch's result is “Rolled back”. In Telegram you may also have received a message like: “Automatic switch of service ‘web’ from tunnel 1 (rathole/tcp) to tunnel 2 (gost/tls) failed and rolled back.”

**Why it happens:** The node moved the service to the new tunnel, but the new tunnel did not come up on the server. So the node went back to the previous tunnel so the service is not left without a tunnel. The reasons in order of likelihood:

1. Another program has taken the port the new tunnel needs.
1. The new tunnel has an “Error” on one of the two servers.

**What to do:**

1. Look at the new tunnel's card. Its status and error text tell the reason.
1. Fix it with [Tunnel troubleshooting](../tunnels/), for example the [“Port is taken”](../tunnels/#port-is-taken) section.
1. You do not need to repeat the switch by hand. The node tries again itself at least 5 minutes later. If you do not want to wait, click “Switch to this tunnel” on that tunnel.

If the service has a “Test config”, the switch is done with a rule in the Linux kernel and no tunnel is restarted. So in those services “Rolled back” does not happen.

**How to know it is fixed:** The next switch in the history has “Done”.

## Manual switch did not happen

**Symptom:** You clicked “Switch to this tunnel” and one of these happened:

- The button does not work and next to it is written: “The source server is not connected and the switch is done on this server.”
- Or: “... is not installed on ... yet.”
- Or the switch is recorded in the history as “Failed” or “Rolled back”.

**Why it happens:**

1. The source server's node does the switch. If the panel cannot reach that server, a manual switch is not possible, even if the tunnels are working.
1. The new tunnel's engine is not installed on one of the two servers yet. Usually because that server's node is old or has not downloaded the engine yet.
1. “Failed” means the panel could not deliver the command to the node. “Rolled back” means the node got the command but the new tunnel did not come up.

**What to do:**

1. If the source server is not “Connected” in “Servers”, first see [Server and node](../servers/).
1. If the engine is not installed, wait a few minutes or update that server's node. See [Updating nodes](../../maintenance/#update-the-nodes).
1. For “Rolled back”, see the [The switch “Rolled back”](#the-switch-rolled-back) section.

In Automatic backup route there is no “Switch to this tunnel” button. There, change the preferred tunnel by moving “Tunnel order” in “Service mode”.

**How to know it is fixed:** The “Current route” label appears on the new tunnel and the history shows “Done”.

## The tunnel went down but the service did not go to the backup

**Symptom:** The preferred tunnel is “Disconnected”, but the service is still on that tunnel and nothing new appears in “Switch history”.

**Why it happens:**

1. **The backup tunnel is not healthy either.** The node only switches to a tunnel that is “Healthy”. If the backup is also “Disconnected” or still “Checking”, the service has nowhere to go.
1. **It is not time yet.** With the default numbers, a tunnel going down is seen about 15 seconds later. If the previous switch was less than a minute ago, the node waits until the end of this minute. If the previous switch “Rolled back”, the node waits 5 minutes.
1. **The license does not have the backup route.** The panel says this: “Automatic backup route is on, but the current license does not have it. The source server keeps only the preferred tunnel, like in manual mode.”
1. **The service mode is “Manual”.** In manual mode, health is measured and shown, but the tunnel is not changed automatically.

**What to do:** See the backup tunnel's status, and if it is not healthy, fix it with [Tunnel troubleshooting](../tunnels/). If the license message came, see [License troubleshooting](../license/). Also check next to the service name that it says “Mode: Automatic backup route”.

**How to know it is fixed:** When the backup tunnel becomes “Healthy” and the preferred tunnel is still “Disconnected”, the switch appears in the history at most one minute later.

## A tunnel is left out of load balancing

**Symptom:** On a tunnel's card it says “Not in load balancing” and the panel says this: “Tunnel ... is unhealthy and has been left out of load balancing. When it is healthy again it comes back by itself.” In Telegram you may also have received a message like: “Tunnel 2 (gost/tls) was removed from load balancing of service ‘web’ (it was not healthy).”

**Why it happens:** The node has seen this tunnel as “Disconnected” or “Target address unreachable” and does not give it new connections. This is load balancing working correctly, not failing. The tunnel itself is broken. (In “Lowest latency”, a healthy tunnel that is not the fastest is shown as “Waiting”, not “Not in load balancing”, and it has no problem.)

**What to do:** Fix that tunnel with [Tunnel troubleshooting](../tunnels/). You do not need to change anything in “Service mode”.

**How to know it is fixed:** After 2 correct answers in a row, the tunnel's label becomes “In load balancing” and, if Telegram alert is on, a message like “Tunnel 2 (gost/tls) returned to load balancing of service ‘web’.” arrives.

## “No tunnel is healthy”

**Symptom:** In the details of a service that has load balancing, this appears: “No tunnel is healthy, so the service's traffic goes nowhere.”

**Why it happens:** All of the service's tunnels are “Disconnected” or “Target address unreachable”. If all say “Target address unreachable”, the problem is not the tunnels. The app on the destination server does not answer. In this case the node keeps the previous list of tunnels so the service is not left without a tunnel.

**What to do:** If all say “Target address unreachable”, see the [“Target address unreachable”](../tunnels/#target-address-unreachable) section. Otherwise first check that the source server and the destination server are “Connected”, then test each tunnel separately with [Tunnel troubleshooting](../tunnels/#the-tunnel-is-disconnected).

**How to know it is fixed:** The message leaves the service details and at least one tunnel becomes “In load balancing”.

## Users disconnect after a tunnel comes back

**Symptom:** The service has “Fixed per IP”. After a tunnel leaves or returns to load balancing, some users must sign in to the app again; for example, they get logged out of an account on a website.

**Why it happens:** In “Fixed per IP”, the node uses the user's IP and the number of healthy tunnels to work out which tunnel each user goes to. When this number changes, most IPs get a different tunnel. Apps that tie a user's sign-in to their IP or to the server behind the tunnel see this change as a fresh sign-in.

**What to do:** This behavior is normal for this method. First fix the unstable tunnel so the number of healthy tunnels changes less. If you wanted load balancing only for a rainy day, set “Automatic backup route”: all users stay on one tunnel and move only when that tunnel breaks. See [Which method should I choose?](../../load-balancing/#which-method-should-i-choose).

**How to know it is fixed:** “Switch history” shows fewer tunnel changes back and forth.

## Next step

If the problem is in a tunnel itself, see [Tunnel troubleshooting](../tunnels/).
