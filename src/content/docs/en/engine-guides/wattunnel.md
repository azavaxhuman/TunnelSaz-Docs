---
title: WatTunnel
description: WatTunnel delivers traffic to an app that runs on the destination server itself.
---

WatTunnel delivers traffic to an app that runs on the destination server itself. In this engine, the target address must be the local address of that same server.

WatTunnel is in the Pro and Plus plans.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

First make sure the app answers on the local address from the destination server. For the first test you can choose `tcp`. The `tls`, `wss`, `grpc`, `udp` and `icmp` options are also available depending on the service settings.

## Where must the app run?

Connect to the app from the destination server itself on its local address. If the app listens only on another address or is on a separate server, this engine is not suitable for it.

The `tcp`, `tls`, `wss` and `grpc` methods need a TCP control port. For `udp`, check UDP access. The `icmp` method uses ICMP packets for the connection between the two servers.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `WatTunnel`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the form does not accept the target address, see whether the app runs on the destination server itself or on another server.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
