---
title: Backhaul
description: In Backhaul the destination server connects to the source server, and the transport method decides which protocol passes through the service.
---

In Backhaul, the destination server connects to the source server, and the choice of transport method decides which protocol passes through the service.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

For a service that has both TCP and UDP, choose `tcp`. For a UDP-only service, you can also try `udp`. `wss` and `wssmux` are available for TCP services.

## Transport method and service protocol

| Method | Service protocol | Description |
| --- | --- | --- |
| `tcp` | `TCP` or a mix of `TCP` and `UDP` | If the app needs both protocols, choose this method. |
| `udp` | `UDP` only | For the connection between the two servers, check access to the control port with both `TCP` and `UDP`. |
| `tcpmux`, `ws`, `wsmux`, `wss` and `wssmux` | `TCP` | The `mux` methods carry several connections over one shared connection. |

`wss` and `wssmux` encrypt the traffic, but they do not verify the identity of the source server. If the tunnel is up but only the UDP part of the service does not answer, check the transport method and the app's target port separately.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Reverse”.
3. In “Tunnel engine”, choose `Backhaul`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If one of the methods cannot be selected, check the service's “Protocol”. With the `udp` method, test UDP access to the control port from the destination server.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
