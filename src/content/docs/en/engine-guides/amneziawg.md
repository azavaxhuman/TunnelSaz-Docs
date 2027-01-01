---
title: AmneziaWG
description: AmneziaWG creates an encrypted link like WireGuard, with packets that are harder to recognize.
---

AmneziaWG creates an encrypted link between two servers. The encryption is the same as WireGuard, but the shape and size of its packets differ for each tunnel, so filters have a harder time recognizing it. Over this link you can have a TCP or UDP service, and the link's control port is UDP.

This engine is in the Pro and Plus plans.

## Before you create

Have two servers connected to the panel. Your app must run on the destination server itself, so the service's target address is `127.0.0.1`. Requests arrive through the link, so the app must listen on every address (`0.0.0.0`). An app that listens only on `127.0.0.1` does not answer.

In “Transport”, choose `udp`. The destination server's UDP control port must be reachable from the source server. AmneziaWG needs no kernel module, but `/dev/net/tun` must exist on both servers. Some cheap virtual servers (OpenVZ and LXC) do not have it.

## AmneziaWG or WireGuard?

WireGuard runs inside the kernel and is lighter. AmneziaWG runs outside the kernel and uses more CPU, but its packets are harder to recognize. If WireGuard is open on your route, choose it. If it does not connect, or stops after a while, try AmneziaWG. Neither is guaranteed, and the [Tunnel Finder](../../tunnel-finder/) shows which one works between your two servers.

The panel sets up the link for this tunnel and makes the keys itself. AmneziaWG does not need to be installed on the user's device.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `AmneziaWG`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the tunnel has an error, check that the firewall does not block the UDP control port and that `/dev/net/tun` exists on both servers.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
