---
title: What is TunnelSaz?
description: Learn what TunnelSaz does, what parts it is made of and what you need to get started.
---

This page says what TunnelSaz is and what parts it is made of. After reading it, you know what you need to get started and which page to continue from.

## The short answer

TunnelSaz is a program that carries user traffic from one server to another through a tunnel. Traffic means all the data that goes between the user and the app and comes back, like a website page the user opens. All the work, from creating a tunnel to seeing its status, is done from one web page called the panel.

## An analogy: two buildings and a corridor

Imagine two buildings on two sides of a city. Guests enter through the door of the first building, but the people they need to see are in the second building. TunnelSaz builds a private corridor between these two buildings. A guest enters through the door of the first building, goes through the corridor and reaches the right room in the second building. The answer comes back through the same corridor.

In this analogy, the buildings are your servers, the door of the first building is a port, and the corridor is the tunnel. The rest of this page continues with these same two buildings.

## Example: the Iran server and the foreign server

Every page of this guide has one example:

- The “Iran server” with address `IP_IR`. The panel is installed on this server.
- The “Foreign server” with address `IP_KHAREJ`. On it runs an app that answers on port `8080`, for example a website or any other app your users must reach from Iran.

:::tip[What do `IP_IR` and `IP_KHAREJ` mean?]
These two addresses are not real. Wherever you see them, replace them with your own servers' IPs. An IP is the number of each server on the internet, like a house number. Most of them are four numbers separated by dots (IPv4). IPv6 is longer and is written with `:`. The company you bought the server from wrote each server's IP in the purchase email or in your account panel.

Wherever you see `IP_IR` in the guide, put your own Iran server's IP, and wherever you see `IP_KHAREJ`, put your own foreign server's IP. Never run a command with `IP_IR` itself, because no such server exists and the command gives an error.
:::

:::tip[What does port mean?]
Every server has thousands of doors, each with a number. These doors are called ports, and each app waits behind one of them. “The app answers on port `8080`” means that app sits behind door number `8080` on the foreign server. That is why the full address of an app is an IP and a port together: `IP_IR:18080` means the Iran server, door number `18080`.
:::

<figure style="max-width:640px;margin-inline:auto">
<svg viewBox="0 0 640 170" role="img" aria-label="The user connects to port 18080 of the Iran server, traffic goes through the tunnel to the foreign server and reaches the app on port 8080." style="width:100%;height:auto;font-family:inherit" fill="none" stroke="currentColor" stroke-width="2">
  <defs><marker id="ts-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor" stroke="none"/></marker></defs>
  <rect x="20" y="40" width="150" height="90" rx="12"/>
  <rect x="250" y="40" width="190" height="90" rx="12"/>
  <rect x="520" y="62" width="100" height="46" rx="23"/>
  <path d="M520 85 H444" marker-end="url(#ts-arrow)"/>
  <path d="M170 75 H250 M170 95 H250" stroke-width="3"/>
  <g fill="currentColor" stroke="none" text-anchor="middle" font-size="15">
    <text x="570" y="90">User</text>
    <text x="345" y="68">Iran server</text>
    <text x="345" y="92" font-size="12" direction="ltr">IP_IR:18080</text>
    <text x="345" y="115" font-size="12">Panel + node</text>
    <text x="210" y="64" font-size="13">Tunnel</text>
    <text x="95" y="68">Foreign server</text>
    <text x="95" y="92" font-size="12" direction="ltr">IP_KHAREJ</text>
    <text x="95" y="115" font-size="12">Node + app (8080)</text>
  </g>
</svg>
</figure>

The path of a request is this:

1. The user connects to input port `18080` of the Iran server. This is the door of the first building.
1. TunnelSaz on the Iran server takes that connection and sends it through the tunnel to the foreign server.
1. TunnelSaz on the foreign server delivers the data to the app on target port `8080`.
1. The app's answer goes back through the same tunnel to the Iran server and then to the user.

The user sees only the Iran server's address and does not need to install anything.

The panel gives these two servers their role names: the Iran server is the “Source server”, because users connect to it, and the foreign server is the “Destination server”, because the app is there. You see both names in the tunnel creation form.

## Three parts: panel, node and engine

**Panel** is the web page from which you manage everything. In our example it is installed on the Iran server, and you open it with a browser. You add servers in the panel, create tunnels and see everyone's status. In our analogy, the panel is the manager's office that decides which door and which corridor there should be.

**Node** is a small program installed on each server. When you click “Add server” in the panel, the panel gives you the node install command. The panel installer also puts a node on its own server. The node runs the panel's commands and keeps tunnels on. The node is the caretaker of each building. Every server that has a node appears on the panel's “Servers” page.

**Engine** is the program that builds the tunnel itself, such as Rathole or GOST. The node runs the engine on both servers. The engine is the material and method for building the corridor.

**Service** is the app you deliver to users through the tunnel, like the app on port `8080` in our example. Each service has at least one tunnel. In the panel, the “Create tunnel” form creates a service with its first tunnel.

## Why several engines?

Each engine carries traffic between the two servers in a different way. On one path one is faster, and on another path another is more stable. That is why TunnelSaz has several engines and several tools to choose between them:

- **Tunnel Finder** tests several engines and transport methods between your two servers and shows which one works. See [Tunnel Finder](../tunnel-finder/).
- **Benchmark** (by this name in the panel) measures the speed, latency and stability of tunnels so you keep the best one. How it works is on the [Measuring speed and stability](../performance/) page.
- **Automatic backup route** keeps several tunnels for one service in paid plans. One tunnel carries the traffic, and if it goes down, the Iran server's node moves the traffic to the next healthy tunnel, even when the panel is off. See [Automatic backup route](../failover/).
- **Load balancing across tunnels** uses all the healthy tunnels of a service together and spreads new user connections between them. See [Load balancing across tunnels](../load-balancing/).

The differences between engines are in [Tunnel types and choosing an engine](../engines/).

## License

Without a license, the panel runs no tunnels. You get the free license from the TunnelSaz Telegram bot, [@Tunnelsazbot](https://t.me/Tunnelsazbot), and it is enough for a simple service. The paid Pro and Plus plans have higher limits and more features. Free tunnels work even when the panel is off. Paid tunnels work only while they have a valid “Online check”. The license service is on the TunnelSaz server and issues the licenses. Each online check is valid for 4 days, and the panel itself refreshes it from the license service every few minutes. Details are in [License and online check](../license/).

## What TunnelSaz does not do

- It is not a VPN app for your phone or computer. TunnelSaz is installed on servers, not on the user's device.
- It does not provide servers. You get the servers yourself from a hosting company.
- It does not work with one server. You need at least two servers, one for the source server and one for the destination server. In our example these two are the Iran server and the foreign server.

## Next step

If you have two Linux servers, start with [Quick start](../getting-started/).
