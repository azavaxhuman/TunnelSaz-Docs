---
title: Server management
description: Each server's page, editing, reconnecting, deleting and bulk actions on several servers.
---

This page describes the everyday tasks with the servers you have added to the panel. Adding a new server and installing a node is in [Install node and connect to the panel](../install-node/). After reading this page, you know where to see each server's status, how to change its address or port, and how to remove a server you no longer need.

## Server list

The “Servers” page shows all servers in one table: “Server”, “Address”, “Status”, “CPU”, “Memory”, “Node version” and “Last seen”. The server the panel is installed on has the “Local node” label.

- Use the filter above the table to switch between “All”, “Connected” and “Offline or pending”. “Waiting” means the server is added but its node is not installed or connected yet.
- In the search box, enter the server's name or address.
- The menu next to each row has “Edit”, “Connect” and “Delete”. Click the row itself to open that server's page.

If a server's status is “Unreachable” or “Reconnect needed”, see [Server and node troubleshooting](../troubleshooting/servers/).

## Each server's page

Each server's page has three tabs.

### Overview

- **“Live status”:** a chart of CPU, memory and network speed (receive and send) over the last “2 minutes” or “15 minutes”. This chart fills from the moment you open the page and is not saved anywhere. If you leave the page, it starts over.
- **“Tunnels on this server”:** all tunnels in which this server is the source server or the destination server.
- **The “Node update” card:** compares this server's node version with the version that comes with the panel, and updates the node with one button. The details are in [Updating nodes](../maintenance/#update-the-nodes).
- **Firewall warning:** if a firewall such as `ufw` is active on the server, the panel writes “Firewall ufw is active on the ‘Foreign server’” and lists the ports that must be open, with the purpose of each: “Panel to node connection”, “Service port” or “Tunnel control channel”. The panel does not change the firewall itself. Open these ports yourself.

### Specs and system

This tab shows the server's specs: “Address”, “Location”, “Public address”, “Panel connection route” (one of “Local”, “Direct”, “Through proxy” or “Through a config”), “Last seen”, “Paired”, “Node version” and “Certificate fingerprint”.

The certificate fingerprint is a short string that works like the node's ID card. With it, the panel makes sure it is talking to the same node that connected first. The “System information” section tells the operating system, kernel, architecture, CPU, memory and uptime of the server, and below it come “Disks” and “Network interfaces”.

:::caution[“This node's binary is not the one the panel sent”]
If you see this warning at the top of the server page, the node file on the server differs from the file the panel sent. Someone may have tampered with it. Update the node again from the “Node update” card, or reinstall it.
:::

### Connect

This tab only matters when the server is not connected yet or must reconnect. It shows the same steps as [Install node](../install-node/).

## Edit server

From the server page's menu, click “Edit”. The “Edit server” window has these:

- **Name and address:** the name you see in the panel and the address the panel uses to connect to the server.
- **“Node port”:** default `28443`. This field only changes the port the panel connects to. If you changed the node port on the server itself (with `sudo tunnelsaz-node port set`), write the same one here.
- **“Server location (optional)”:** “Country” and “City” are only for showing the server on the [Dashboard](../dashboard/) map. If the server itself has reported its country, the panel suggests it and you accept it with “Use this country”.
- **“Server's public address”:** the IP or domain that the other server of each tunnel uses to connect to this server. If left empty, the address above is used. If you write a domain instead of an IP and the server's IP changes later, you only need to change the domain's DNS record.
- **“Panel connection proxy”:** only needed when the panel cannot connect directly to this server. It is either “Proxy type” or “Proxy address” (a proxy that runs on the panel server) or “A config from My configs” (the panel runs an Xray with one of [your configs](../configs/) and connects through it). The panel-to-node connection stays encrypted inside the proxy too.

## Reconnect and new install command

From the server page's menu, a server that is not connected yet has the “New install command” option, and a server that was connected before has the “Reconnect” option. Both create a new install command and open the install window.

- **“New install command”:** when the previous install command has expired (“The install command has expired. Create a new install command.”). Each install command is valid for one hour by default.
- **“Reconnect”:** when the server has “Reconnect needed”, for example after you reinstalled the node or moved the panel to a new server. The command the panel creates this time has the `--force` option so the node drops its previous connection. The tunnels and server settings in the panel are not touched.

Run the command on the server itself as the first time. The steps are in [Install node](../install-node/#connect-to-the-panel).

## Delete server

From the server page's menu, click “Delete server”. The panel asks:

> The server “Foreign server” is deleted from the panel. The node on the server itself is not removed, and to connect again it must be reinstalled and reconnected.

Two points:

- A server that still has a service built on it is not deleted. The panel names those services. Delete those services first ([Service and tunnel management](../services/#delete-a-tunnel-or-service)).
- Deleting from the panel does not remove the node from the server. To remove the node from the server itself, see [Uninstall](../maintenance/#uninstall).

## Work on several servers together

The “Bulk actions” button on the “Servers” page has two jobs:

- **“Sync servers”:** the panel sends the state it intends for each server (its tunnels and settings) to the selected servers again. It helps when you think a server did not receive a recent change.
- **“Delete servers”:** deletes the selected servers from the panel one by one, with the same rule as deleting one server.

## Next step

To create a tunnel on your servers, see [Create the first tunnel](../quickstart/), and to edit and restart tunnels, see [Service and tunnel management](../services/).
