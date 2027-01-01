---
title: What is a node?
description: The node is the TunnelSaz program on each server that runs the tunnels and keeps them healthy, even when the panel is off.
---

The node is the small TunnelSaz program that is installed on each server and runs the tunnels on that server. After reading this page, you know what the node does, why tunnels work without the panel too, and how the node port differs from the control port. Its installation is in [Install the node and connect to the panel](../install-node/).

## Panel, node and engine

TunnelSaz has three parts:

- **Panel** is the page you open in the browser. You make the decisions in the panel: which tunnel, with which engine, on which port.
- **Node** sits on each server and does the work. It keeps the settings the panel sends on that server's disk, and turns engines on and off and keeps them healthy.
- **Engine** is the program that builds the tunnel itself, such as Rathole or GOST. The node runs each side of each tunnel as a separate program in `systemd`.

Like a restaurant: the panel is the order counter, the node is the chef of each kitchen, and the engines are the stoves. An order is recorded once, and then the kitchen keeps the food ready by itself.

The panel server itself also has a node. Installing the panel on the Iran server also installs that server's node and connects it to the panel. So on the “Servers” page there is one server from the start, and for every other server, such as the foreign server, you install a separate node.

<figure style="max-width:640px;margin-inline:auto">
<svg viewBox="0 0 640 220" role="img" aria-label="The panel on the Iran server connects to each server's node through the node port. The engines of the two servers build a tunnel together through the control port." style="width:100%;height:auto;font-family:inherit" fill="none" stroke="currentColor" stroke-width="2">
  <defs><marker id="ts-node-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor" stroke="none"/></marker></defs>
  <rect x="380" y="20" width="240" height="180" rx="14"/>
  <rect x="20" y="20" width="240" height="180" rx="14"/>
  <rect x="470" y="50" width="130" height="40" rx="10"/>
  <rect x="400" y="110" width="200" height="34" rx="10"/>
  <rect x="400" y="152" width="200" height="34" rx="10"/>
  <rect x="40" y="110" width="200" height="34" rx="10"/>
  <rect x="40" y="152" width="200" height="34" rx="10"/>
  <path d="M535 90 V108" marker-end="url(#ts-node-arrow)"/>
  <path d="M470 70 C330 70 300 100 242 122" marker-end="url(#ts-node-arrow)" stroke-dasharray="6 5"/>
  <path d="M400 169 H240" stroke-width="3"/>
  <g fill="currentColor" stroke="none" text-anchor="middle" font-size="14">
    <text x="500" y="42" font-size="15">Iran server</text>
    <text x="140" y="42" font-size="15">Foreign server</text>
    <text x="535" y="75">Panel</text>
    <text x="500" y="132">Node</text>
    <text x="500" y="174" font-size="12">Engine (one side of the tunnel)</text>
    <text x="140" y="132">Node</text>
    <text x="140" y="174" font-size="12">Engine (the other side of the tunnel)</text>
    <text x="330" y="66" font-size="12">Node port</text>
    <text x="320" y="160" font-size="12">Tunnel through the control port</text>
  </g>
</svg>
</figure>

## Tunnels also work without the panel

The node keeps all tunnel settings on its server's disk, and each side of each tunnel is a separate program. So if the panel is turned off, cannot reach the server or is even deleted, the tunnels stay on. The panel is needed only to change something, see status and send alerts.

There is one exception: paid-plan tunnels depend on the [license online check](../license/), and the node gets this check only through the panel. If the panel is off, paid tunnels work until the end of the last online check, meaning up to 4 days. Free-plan tunnels do not wait for any check.

## Tunnel health and switching are the node's job

The source server's node checks the health of its tunnels every few seconds. If the service has an [Automatic backup route](../failover/) or [Load balancing](../load-balancing/), the node itself switches the tunnel or takes the broken tunnel out of load balancing. The panel only shows the result and sends a Telegram message. So these tasks continue even when the panel is off.

## Node port and control port

Do not mix these two up:

| | Node port | Control port |
| --- | --- | --- |
| Who connects? | The panel, to each server's node | The engine of one side of the tunnel, to the engine on the other side |
| For what? | Sending settings and getting status | Building the tunnel itself |
| How many? | One for each server, default `28443` | One for each tunnel, in the “Create tunnel” form |
| Where is it changed? | “Advanced settings” when you “Add server”, or `tunnelsaz-node port set` | The form for creating or editing that tunnel |

The panel connects to the node, not the other way around. So the Iran server must be able to reach the foreign server's node port. If you have a firewall between the two servers, open the node port for the panel server's IP.

## How do the node and the panel talk securely?

- **Install command:** the panel creates a one-time token for each server that has an expiry date. A token is like a one-time key at the building entrance: it works only once and is deleted after connecting. The token's secret itself is never sent over the network. The panel and the node only prove to each other that both have it.
- **After connecting:** the panel signs a certificate for each node, and the node talks only with a panel whose certificate matches that signature. All communication is encrypted (TLS). If someone else finds the node port, the node does not answer them.
- **Version signatures:** the node installs or updates only a file that has TunnelSaz's official release signature, and checks engines before installing them against their recorded hash.

## If the panel server is lost

The tunnels stay on on the servers, with the same paid-plan exception we mentioned above. Restore the panel from a [backup](../maintenance/#restore) onto a fresh server. The backup has the key the panel signs nodes with, so the nodes connect to the new panel without reinstalling. Without a backup this key is lost, and you must install and connect every node again. That is why you should keep the backup somewhere safe outside the panel server.

## If the node reboots

After the server reboots, `systemd` starts the node and all the tunnels by itself, and the node reads the settings from disk. You do not need to do anything. Only paid-plan tunnels wait for the first fresh online check that comes through the panel. If the panel is on, this takes a few seconds. If the panel is off, they wait until the panel is on.

## Everyday tasks with the node

- **Update:** nodes are updated from each server's page in the panel. On the Free plan the tunnels stay on. On a paid plan the tunnels on that server disconnect for a few seconds and then come back by themselves. See [Node update](../maintenance/#update-the-nodes).
- **`tunnelsaz-node` console:** on each server, `sudo tunnelsaz-node` opens a menu for status, port, logs, restart, update from file and firewall check. See [Node console](../install-node/#node-console).
- **“Reconnect”:** if a server's node is broken or reinstalled, on that server's page “Reconnect” creates a new install command that connects the node to the panel again. See [Server management](../servers/#reconnect-and-new-install-command).
- **Delete:** “Delete server” in the panel only removes the server from the panel. The node itself is deleted on that server with `tunnelsaz-node uninstall`. See [Uninstall](../maintenance/#uninstall).

## Next step

Now [install the node on the foreign server and connect it to the panel](../install-node/).
