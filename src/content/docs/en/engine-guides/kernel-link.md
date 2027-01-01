---
title: Kernel Link
description: Kernel Link creates a link in the Linux kernel.
---

Kernel Link creates a link in the Linux kernel. This link does not add encryption to the traffic.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

The `gre`, `ipip`, `gre-udp`, `ipip-udp`, `sit` and `ip6ip6` methods are available depending on the IP version. For `ip6ip6`, both servers must have a public IPv6 address. With the `gre-udp` and `ipip-udp` methods, check the UDP control port.

## Choose the method by IP version

| Method | Public address of the two servers |
| --- | --- |
| `gre` and `ipip` | Both servers must have IPv4, and the network must pass the chosen protocol. |
| `gre-udp` and `ipip-udp` | Both servers must have IPv4. The connection between the two servers uses UDP. |
| `sit` | The link is built over an IPv4 path between the two servers. |
| `ip6ip6` | Both servers must have a public IPv6 address. |

The panel puts an internal address on both ends of the link. The app must run on the destination server itself and accept requests that arrive through the link. If it answers only on that server's local address, check the app's listen address.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `Kernel Link`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the option is disabled, check the tunnel's IP version and both servers' addresses. If the tunnel shows an error, see whether the firewall and kernel on both servers accept the chosen method.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
