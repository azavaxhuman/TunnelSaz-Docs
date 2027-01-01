---
title: Frp
description: In Frp, the destination server starts the control connection to the source server.
---

In Frp, the destination server starts the control connection to the source server. Users enter through the same input port of the service on the source server.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

For the first test you can choose `tls`. For `quic` and `kcp`, the source server's firewall must also allow UDP in to the control port.

## Differences between transport methods

| Method | Connection between the two servers |
| --- | --- |
| `tls` | The destination server connects to the source server's control port with TLS. |
| `ws` | The same control connection is made over WebSocket on TLS. |
| `quic` and `kcp` | They also use UDP. For the control port on the source server, check `TCP` and `UDP` access. |

Frp can pass the user's IP to the app with PROXY protocol. Turn this option on when the receiving app accepts PROXY protocol. If the app does not expect to receive it, it may not answer requests even with the tunnel active.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Reverse”.
3. In “Tunnel engine”, choose `Frp`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the service does not answer, check the input port and the control port separately. Run the control port access test from the destination server.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
