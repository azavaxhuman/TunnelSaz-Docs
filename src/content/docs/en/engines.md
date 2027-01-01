---
title: Tunnel types and choosing an engine
description: Learn about direct and reverse tunnels and choose an engine for the service protocol and the network between the two servers.
---

This page helps you choose the right tunnel type and engine for your service. When you create a tunnel, the panel asks you three things. The service protocol says whether your app uses `TCP`, `UDP` or both. The tunnel type says which direction the connection between the two servers goes. The engine and transport method decide how traffic moves between them.

:::tip[What is the difference between TCP and UDP?]
`TCP` is like registered mail: every piece must arrive, and if one is lost it is sent again. Websites, SSH and most apps use `TCP`. `UDP` is like a live stream: the pieces go one after another, and if one is left behind the app does not wait for it. Online games, voice calls and DNS usually use `UDP`. If you do not know which one your app uses, start with `TCP`.
:::

## Direct or reverse tunnel?

| “Tunnel type” | Who starts the connection? | Which server has the control port? |
| --- | --- | --- |
| “Direct” | The source server connects to the destination server. | Destination server |
| “Reverse” | The destination server connects to the source server. | Source server |

In both cases, the user connects to the **input port of the source server**. Traffic leaves the **destination server** toward the **target address and target port**. The only difference is which server starts the connection between the two servers. In the guide's standard example, if the foreign server can connect to the Iran server but not the other way around, choose “Reverse”.

:::tip[An everyday example]
A “Direct” tunnel is like the Iran server calling the foreign server and keeping the line open. A “Reverse” tunnel is the other way: the foreign server calls the Iran server. This is for when a call from Iran does not reach the foreign server, for example because the path from Iran to that server is blocked, but the foreign server can call Iran. In both cases, once the line is connected, whatever users give to the Iran server goes over that same line to the foreign server. If you do not know which direction is open, try both or run [Tunnel Finder](../tunnel-finder/).
:::

![The “Create tunnel” page with the “Tunnel type” step and a preview of the direct and reverse route](../../../assets/shots/en/engines.png)

## Which engine should you start with?

1. Find out the app's protocol. For a website or SSH, `TCP` is usually enough. If the app also needs `UDP`, choose the right option in the form from the start.
1. See which server can start a connection to the other server's control port. Choose that direction.
1. From the options the panel shows as available for this combination, choose an engine and transport method. When several options fit, test them on these same two servers with [Tunnel Finder](../tunnel-finder/).

The service protocol can be different from the control port protocol. For example, in [Hysteria 2](../engine-guides/hysteria/) the control port is `UDP` and the service itself can be `TCP`. Check access to each port according to its role.

If your app needs both TCP and UDP, check support for both **in the same transport method**. For example, [Backhaul](../engine-guides/backhaul/) uses the `tcp` method to carry both protocols. [Phantun](../engine-guides/phantun/) carries only one UDP port. If the two servers have different architectures, the transport method must be compatible with both. Architecture is the type of server processor: most servers are `amd64` and some are `arm64`. The command `uname -m` on each server shows it: `x86_64` means `amd64` and `aarch64` means `arm64`.

## Engine guides

| If you are looking for | Guides |
| --- | --- |
| Reverse tunnel between two servers | [Rathole](../engine-guides/rathole/), [Rathole Plus](../engine-guides/rathole-plus/), [Backhaul](../engine-guides/backhaul/), [Frp](../engine-guides/frp/) |
| Choosing between a direct and a reverse tunnel | [Shift Tunnel and Shift Tunnel Reverse](../engine-guides/shift-tunnel/), [GOST and GOST Reverse](../engine-guides/gost/), [Xray and Xray Reverse](../engine-guides/xray/) |
| Direct tunnel with WebSocket, TLS or other options | [Chisel](../engine-guides/chisel/), [Wstunnel](../engine-guides/wstunnel/), [WatTunnel](../engine-guides/wattunnel/), [WaterWall](../engine-guides/waterwall/) |
| Direct tunnel with a `UDP` control port | [Hysteria 2](../engine-guides/hysteria/), [WireGuard](../engine-guides/wireguard/), [AmneziaWG](../engine-guides/amneziawg/) |
| Carrying one `TCP` port over DNS | [DNSTT](../engine-guides/dnstt/), [MasterDnsVPN](../engine-guides/masterdnsvpn/), [Slipstream](../engine-guides/slipstream/) |
| Methods that depend on the network and settings of the two servers | [PingTunnel](../engine-guides/pingtunnel/), [Phantun](../engine-guides/phantun/), [Paqet and Paqet Plus](../engine-guides/paqet/), [IPX](../engine-guides/ipx/), [Kernel Link](../engine-guides/kernel-link/), [Kernel Forward](../engine-guides/kernel-forward/) |

In the “Tunnel engine” step, TunnelSaz's own engines and the paid engines are in the “Special engines” section at the top, with the free engines below. You choose the transport after the engine, in the “Connect” step.

If you only want to send one port from a server to a target address and target port, see [Port forwarding](../port-forward/).

## Transport method names in plain language

You do not need to know all of them. For each combination, the panel shows only the methods that fit, and [Tunnel Finder](../tunnel-finder/) tests them for you too. This table only says roughly what each name means.

| Name | What does it mean? |
| --- | --- |
| `tcp` | A simple connection between two servers. It is fast and good for starting and testing. In most engines it does not encrypt data itself, but some engines such as IPX and WaterWall add encryption on top. Each engine's guide says so. |
| `tls` | The same lock that `https` websites have. It encrypts data so it is not read on the way. |
| `tcpmux`, `wsmux` and `wssmux` | The same `tcp`, `ws` and `wss`, except they carry several user connections over one shared connection. |
| `mtls` and `mwss` | The same `tls` and `wss`, which carry several connections over one shared connection. |
| `phts` | It sends traffic in several short HTTP requests over `tls`. |
| `ws` and `wss` | WebSocket, a method websites use for live messages. Traffic looks like website traffic. `wss` is the same `ws` with a `tls` lock. |
| `grpc`, `h2` and `xhttp` | They make traffic look like normal requests of today's websites. |
| `quic`, `kcp` and `udp` | They work over UDP. On a path where many packets are lost, they are sometimes faster than `tcp`. |
| `h3` and `wts` | They work over HTTP/3, which runs on UDP, so the control port must be reachable over UDP. `wts` means WebTransport. |
| `salamander` | A method in Hysteria that scrambles `quic` packets so they do not look like normal QUIC. |
| `faketcp` | It makes UDP packets look like TCP, for a network that slows or blocks UDP. It has no encryption. |
| `nat` | It sends the port straight to the other server with Linux's own `nftables`. It has no encryption. |
| `noise` | Lightweight encryption between two servers, without a certificate. |
| `reality` | An Xray method that makes the connection look like connecting to another well-known website, and needs no certificate. |
| `https` | In Shift Tunnel, a connection that looks from outside like a browser visiting a website and carries all the ports. |
| `icmp` | It carries traffic in the same packets that the `ping` command sends. |
| `doh` and `dot` and DNS engines | They carry traffic in DNS queries, meaning the same system that turns a site name into an IP. It is slow, but sometimes it is the only open way. |
| `gre`, `ipip`, `sit` and `ip6ip6` | In Kernel Link, a tunnel that Linux itself makes, without a separate program. It is light and fast, but has no encryption. IPX also has `gre` and `ipip` methods, but there IPX itself encrypts the data. |
| `gre-udp` and `ipip-udp` | The same `gre` and `ipip` that go inside UDP packets. Both servers must have IPv4. |

## How to test your choice

1. First create only one test service with the panel's suggested values.
1. From the user's side, try a real request of that app. For example, if the service is UDP, test it with a UDP app.
1. If traffic passes but the speed or stability is not good, compare two methods on the same servers and the same service. To find the problem, you can use [Measuring speed and stability](../performance/) and [Fix connection errors](../troubleshooting/).

## The “Protocols” page in the panel

The “Protocols” menu lists all the engines of this panel, as they come in the panel package. When you want to know whether an engine is in your plan or which transport methods it has, this is faster than the “Create tunnel” form. For each engine you see:

- **“Plan”:** “Free”, Pro or Plus. “Some settings with Pro” means the engine itself is free but some of its options are paid.
- **“Version”:** the version of the engine program that comes with the panel. “Built into the panel” means the engine has no separate program and the node and the server kernel do its job.
- **“Transports”:** the transport methods of that engine. The meaning of each name is in [the table above](#transport-method-names-in-plain-language).
- **“Traffic it carries”:** TCP, UDP, “Raw packets” (engines that move network packets instead of connections), “Over DNS”, and whether it also works over IPv6. The yellow “No encryption” label means this engine does not encrypt the traffic between the two servers.
- **“License”:** the open-source license of the engine itself, such as `MIT` or `Apache-2.0`.

## Why is an option disabled in the form?

The connection direction, service protocol, server architecture and license decide which options are available. If an engine or transport method is disabled, read the note next to it. For example, some methods are only available on `amd64` and some carry only one port of the service.

## Next step

Instead of guessing, test the engines on your own two servers: [Tunnel Finder](../tunnel-finder/).
