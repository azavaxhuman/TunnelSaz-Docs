---
title: Rathole
description: Rathole suits the case where the destination server can connect to the source server's control port.
---

Rathole suits the case where the destination server can connect to the source server's control port. The service can carry TCP or UDP traffic.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

Start with the `tcp` method for a simple test. If you want encryption for this tunnel, you can choose `noise`. The `tls`, `ws` and `wss` methods are available only for `amd64`.

## Choose the transport method

| Method | What is the difference? |
| --- | --- |
| `tcp` | It is a simple TCP connection between the two servers. This method does not encrypt the traffic itself. |
| `noise` | It encrypts the traffic between the two servers with Noise. It is available on `amd64` and `arm64`. |
| `tls` | The connection between the two servers uses TLS. |
| `ws` and `wss` | Both use WebSocket. `wss` is over TLS. |

If you changed the transport method for a test, check the control port on the source server again. Then send the same previous request to the input port so the result is comparable.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Reverse”.
3. In “Tunnel engine”, choose `Rathole`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the tunnel does not come up, first check access to the source server's control port from the destination server. If one of the methods is disabled, check the architecture of both servers.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
