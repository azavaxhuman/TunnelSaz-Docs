---
title: Wstunnel
description: Wstunnel has several transport methods.
---

Wstunnel has several transport methods. The simplest option to start is `wss`.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

For `h2` you need a direct network path between the two servers, and there must be no proxy or CDN between them. If you choose `wts`, the UDP control port on the destination server must be reachable from the source server.

## Comparison of the three methods

| Method | What path does it need? |
| --- | --- |
| `wss` | WebSocket over TLS. If the TCP control port is reachable, try this method to start. |
| `h2` | HTTP/2 over TLS. There must be no proxy or CDN between the two servers. |
| `wts` | WebTransport over HTTP/3. The control port must be reachable over UDP. |

Opening the panel in the browser only shows access to the panel itself. Check the Wstunnel control port from the source server.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `Wstunnel`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If you do not connect with `h2`, check the network path and whether there is a proxy or CDN. For `wts`, test UDP access separately.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
