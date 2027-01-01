---
title: GOST and GOST Reverse
description: With GOST the connection starts from the source server.
---

With GOST the connection starts from the source server. With GOST Reverse the destination server starts the connection and the control port is on the source server.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

For a simple connection you can try `tls`. For `quic`, `h3` and `kcp`, the control port is UDP. If you choose `icmp`, create only one GOST tunnel with this method for each server that accepts the connection.

## Differences between transport methods

| Method | What is the difference? |
| --- | --- |
| `tls` and `mtls` | Both are over TLS. `mtls` carries several connections over one shared connection. |
| `wss` and `mwss` | They use WebSocket over TLS. `mwss` is the multi-connection mode. |
| `grpc` and `h2` | Both use HTTP/2 over TLS. |
| `phts` | It sends several short HTTP requests over TLS. |
| `quic`, `h3` and `kcp` | The control port must be reachable over UDP. |
| `icmp` | It uses ICMP packets. |

To compare GOST and GOST Reverse, keep the transport method the same so you measure the effect of the connection direction. If the tunnel is active but the service does not answer, first test the target address and port from the destination server.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. Choose the tunnel type according to your network's connection direction.
3. In “Tunnel engine”, choose GOST for “Direct” and GOST Reverse for “Reverse”.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If both servers are connected to the panel but the tunnel does not come up, see in the form's review which server connects to the control port. Then test from that server and with the protocol of the chosen method.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
