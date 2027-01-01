---
title: Service and tunnel management
description: Editing the service and tunnel, adding a second tunnel, new key, restart, test and delete.
---

This page describes the tasks you do with your services and tunnels after [Create the first tunnel](../quickstart/). After reading it, you know how to change a service's port, how to add a second tunnel, and what each button in the tunnel menu does.

Reminder: A **service** is what you create with “Create tunnel”: a name, its ports and one or more tunnels. A **tunnel** is the way that service's traffic goes from the source server to the destination server. Each service can have several tunnels, like several roads between two cities.

## The “Tunnels” page

The “Tunnels” page lists all services. With the “Status” filter, see only services that “Needs attention” or are “Healthy”. With the server filter, see only the services of one source server. Click a service to open it and see its tunnels.

In each service, the colored tunnel is the current route of traffic and has the “Current route” label. The other tunnels are on standby. The other labels mean:

- **“Preferred tunnel”:** the first tunnel in the order, which traffic goes to first in [Automatic backup route](../failover/).
- **“In load balancing” and “Not in load balancing”:** only in a service that has [Load balancing](../load-balancing/).
- **“Outside the plan”:** the current plan does not keep this tunnel ([Plans](../plans/)).

### Traffic of each service and tunnel

Next to each service and on each tunnel's card, the “Download” and “Upload” of the last 24 hours are shown separately. Download is the data that reached the user, and upload is the data the user sent.

The source server counts this on the service ports, in the same way for every engine. Only the user's own data counts: the tunnel's encryption, the check messages and packets the network sends again are not in this number. Your server provider's number may therefore be a little higher, because it counts all of those too.

### Data cap and resetting usage

The panel shows what each service and tunnel has used since it was last reset. There are three items for it. “Usage chart” has its own button on the tunnel card, and the rest are in the ⋯ menu of the service or tunnel:

- **“Usage chart”:** the chart of that service or tunnel over time.
- **“Data cap”:** write the cap in gigabytes and, if you want, let the usage go back to zero every day, week or month. The cap itself is in Pro and Plus, but the periodic reset works in every plan.
- **“Reset usage”:** usage is counted from zero from this moment. The charts stay, unless you also turn on “Delete the charts too”. Resetting a service also resets its tunnels.

When a cap is used up you see the label “Closed by data cap”, and this happens:

- **The cap of a service:** all of its tunnels close.
- **The cap of a tunnel:** with [Automatic failover](../failover/) and [Load balancing](../load-balancing/) only that tunnel closes and the others go on. In manual mode, or when the service has a single tunnel, the service closes.

To close the whole service when one tunnel uses up its cap, open the service mode window from the service menu and select “Close the whole service” under “When a tunnel uses up its data cap”. To open it again, raise the cap or reset the usage. The entry server keeps the cap itself, so it works while the panel is off too.

## Edit the service and ports

On the service card, click “Edit this service”. Here you change the service name, the protocol (`TCP`, `UDP` or `TCP+UDP`) and the ports. Each port row has one input port on the source server and one target address and port. If you leave the target address and port empty, `127.0.0.1` and the same number as the input port are used.

The destination server connects to exactly the address and port you write here. If the app is on the destination server itself and listens only on `127.0.0.1`, set the target address to `127.0.0.1` too. If it listens only on another IP, write that IP.

After saving, the changes are sent to the source server and the destination servers, and the active tunnel is cut for a few seconds.

If another program has taken a port on the source server, the form under that row writes “This port is open on the source server. Another program may be using it.” Choose another port or see [Port is taken](../troubleshooting/tunnels/).

## Add a second tunnel to a service

Below each service's tunnel list is the “Add tunnel” button. The “Add tunnel” window asks for the destination server, the engine and its settings. It does not ask for the ports, because they belong to the service itself.

The new tunnel stays on standby and carries no traffic until you do one of these:

- Click “Switch to this tunnel” on its card (in “Manual” mode).
- Set [Service mode](../failover/) to “Automatic backup route” or “Load balancing across tunnels” so the second tunnel is used too.

The number of tunnels per service depends on the plan. Free has 2 tunnels per service. The full table is in [Plans](../plans/).

## Switch to another tunnel

In “Manual” mode, every ready tunnel's card has a “Switch to this tunnel” button. Before switching, the panel says:

> Current connections are cut and users reconnect. If the new tunnel does not come up, the source server goes back to the previous tunnel by itself.

After the switch you see one of these three messages: “Switched. Traffic now goes through the new tunnel.”, “The source server could not start the new tunnel and went back to the previous one.” or “The result of the switch is unknown. The panel kept the previous tunnel active.” If you see one of the last two messages, see [Manual switch did not happen](../troubleshooting/failover/).

In “Automatic backup route” mode this button is not there, because the source server decides itself. All switches, manual and automatic, are recorded in “Switch history” from the service's menu.

## Each tunnel's menu

Each tunnel's card has a “Logs” button that shows the tunnel's recent log lines on the source server or the destination server ([Logs](../logs/)). Next to it are “Usage chart” and “Edit this tunnel”. The other actions are in the card's ⋯ menu:

| Option | What it does |
| --- | --- |
| Speed test | Tests one of [your configs](../configs/#test-from-inside-a-tunnel) from inside this tunnel. Only in a TCP service and in the Pro and Plus plans |
| Restart | Runs the tunnel program again |
| Scheduled restart | Repeats the same thing every so many minutes |
| Delete tunnel | Removes the tunnel |

**“Edit this tunnel”:** Changes the tunnel's engine, transport method and settings. The changes are sent to both servers, and if the tunnel is active it comes up again.

If the health check sees a tunnel as broken, its card shows a yellow box with the reason for the failure. The “Refresh status” button in that same box asks the tunnel's status again right now.

### New key

So that only your two servers can connect to each other, engines have a key or password that the panel made itself. If you think this key has leaked somewhere, click the “New key” button in “Edit tunnel”. The panel says:

> All the keys and passwords the panel made for tunnel 1 are made again and sent to both servers. The tunnel disconnects and reconnects once for a few seconds. The ports and settings you entered yourself are not changed.

### Restart

Restart means turning the tunnel program off and on again, like turning a modem off and on when the internet hangs. In the “Restart tunnel 1” window, choose whether it is on “Both servers” or only the “Source server” or the “Destination server”. The open connections of that tunnel are cut for a few seconds, and the settings are not changed.

Restart does not start a tunnel that is not running on that server. To restart all tunnels of a service together, click “Restart service” from the service's menu.

### Scheduled restart

Some engines get slow after a few hours of work and a restart fixes them. “Scheduled restart” does this automatically. In the tunnel's menu or the service's menu, enter “Every how many minutes” between 10 and 10080 minutes (one week) and click “Save schedule”.

- On a tunnel, each time only that tunnel is restarted on the source server and the destination server.
- On a service, each time all of the service's tunnels are restarted, and a tunnel that is off is skipped.
- The panel itself runs the schedule, not the node. If the panel is off, the restarts do not happen either.
- The window shows “Next run” and the “Last run” result.

A short interval makes users' connections unstable. Start with a few hours and shorten it only if needed.

## Delete a tunnel or service

- **“Delete tunnel”:** appears in the menu only for a tunnel that is not the current route of traffic right now. If you want to delete the active tunnel, first switch to another tunnel. Deleting also frees the tunnel's control port.
- **“Delete service”:** from the service's menu. The service and all its tunnels are deleted, and its traffic is cut.
- **“Delete services”:** with “Bulk actions” on the “Tunnels” page, delete several services together. Their tunnels are removed from both servers.

## If the panel says the server state is newer

If you have restored the panel from an old backup, the servers may have tunnels that were created or changed after that backup. In this case the panel changes nothing on the server and writes on the service “The server state is newer than the panel state (for example after restoring a backup). The panel does not change it until you confirm.”

If you want the backup state to take effect, click “Replace with panel state”. Any change applied to that server after the backup is lost. If you need the recent changes, do not click the button and build those changes again in the panel.

## Advanced

### When the source server is not connected

If a service's source server is not connected to the panel, the panel writes on that service: “The source server (Iran server) is not connected. Tunnels keep working on the servers, but live status is not visible and switching is not possible.” The tunnels keep working, because the [node](../what-is-a-node/) keeps them running even without the panel. You just cannot send a recent change.

## Next step

For the second tunnel to be used automatically, read [Automatic backup route](../failover/).
