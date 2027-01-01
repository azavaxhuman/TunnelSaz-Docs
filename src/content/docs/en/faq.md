---
title: FAQ and glossary
description: Short answers to common questions about the node, speed, backup route and backup, and the meaning of the terms in this guide.
---

This page gives short answers to common questions, and each answer links to a page that covers the topic in full. At the end of the page is the guide's glossary.

## Why is the server “Connected” but the service does not answer?

“Connected” only means the panel has a connection to that server's node. First send a request to the target address and target port on the destination server. Then check the input port, service protocol, tunnel status and the connection between the two servers with [Fix connection errors](../troubleshooting/).

## If the panel goes down, does the tunnel go down too?

Free plan tunnels do not. Traffic does not pass through the panel, and the nodes run the tunnels even without the panel. When the panel comes back, tunnel management and status come back too. Paid tunnels are different: if the panel cannot reach the license service for 4 days, or a server reboots while the panel is off, paid tunnels stay stopped until the connection returns. See [Online check](../license/#online-check).

## Which engine is faster?

It depends on the network between the two servers, the engine settings and the type of traffic. Measure latency and speed separately on the same real path and repeat the test at several different hours. The method is in [Measuring speed and stability](../performance/).

## How does the automatic backup route work?

When a service has several tunnels, the source server's node checks tunnel health every few seconds. If the tunnel that carries traffic goes down, the node moves traffic to the next healthy tunnel. With the default settings, a failure is noticed about 15 seconds later and users reconnect once. The node does this itself, so it continues even while the panel is off. This feature is in Pro and Plus. Details are in [Automatic backup route](../failover/).

## How is the backup route different from load balancing?

In the backup route, one tunnel carries all the traffic and the rest are on and waiting. In load balancing, all healthy tunnels work together and each new connection goes to one of them. Neither changes the tunnel over time, for example every few minutes. Details are in [Load balancing across tunnels](../load-balancing/).

## What should I keep to move the panel to another server?

A checked backup of the panel, with its settings and CA. If the backup has a password, make sure before you start that you can open it. The steps are in [Restore](../maintenance/#restore).

## Where do I find my server's IP?

The company you bought the server from has written the IP in the purchase email and in your account panel. On the server itself, run `hostname -I` too. Usually the first number it shows is the IP. Wherever you see `IP_IR` or `IP_KHAREJ` in the guide, put your own Iran server's or foreign server's IP in its place.

## Glossary

| Term | Meaning in this guide |
| --- | --- |
| Panel | The TunnelSaz web app that you manage everything from |
| Server | Any Linux machine you add to the panel |
| Node | The TunnelSaz program on each server that runs the tunnels |
| Source server | The server whose input port users connect to |
| Destination server | The server from which tunnel traffic reaches the target address |
| Tunnel | The path that traffic takes from the source server to the destination server |
| Service | A name, ports and one or more tunnels that you create with “Create tunnel” |
| Engine | The program that builds the tunnel, such as Rathole or GOST |
| Transport method | The shape of the traffic between the two servers, such as `tcp` or `wss` |
| Control port | The port the engine uses to connect the two servers together |
| Health check | A test the source server's node runs every few seconds to see whether the tunnel is healthy, like taking a pulse |
| Automatic backup route | One tunnel carries traffic and, if it goes down, the next healthy tunnel takes its place (failover) |
| Load balancing | All healthy tunnels work together and new connections are spread among them (load balancing) |
| Switch | The act of changing the tunnel that carries the service's traffic, whether manual or automatic |
| Full path | The user's path all the way to the end, checked with a “Test config”, not only the tunnel itself |
| Online check | The 4-day check of a paid license that the panel gets from the license service |
| IP | Each server's number on the internet, like a house number. IPv4 is four numbers separated by dots. IPv6 is longer and is written with `:` |
| `IP_IR` and `IP_KHAREJ` | Placeholders for your own Iran server's and foreign server's IP. Never put these words themselves in a command |
| Port | The number of a door on the server. Each app waits behind one of these doors, for example a website behind `443` |
| `127.0.0.1` | Means “this same server”. When the target address is `127.0.0.1`, the destination server gives the data to an app on itself |
| `root` | The full administrator user of the server, who is allowed to install any program |
| Terminal and `ssh` | A window for typing commands. `ssh root@IP_IR` connects this same window to the Iran server |
| Firewall | The guard at the server that allows connections only to open ports |
| Log | The notebook where a program writes every action and every error |
| Reboot and restart | Reboot means the server itself turning off and on. Restart means a program closing and opening again |
| Hash and signature | A hash is a file's fingerprint. A signature means TunnelSaz has confirmed that the fingerprint belongs to its own file |
| HTTPS certificate | The panel's ID card, with which the browser makes sure it is talking to the panel itself |

## Next step

If you have not started yet, read [What is TunnelSaz?](../what-is-tunnelsaz/).
