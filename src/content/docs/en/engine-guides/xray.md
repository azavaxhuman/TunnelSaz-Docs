---
title: Xray and Xray Reverse
description: With Xray the source server starts the connection.
---

With Xray the source server starts the connection. With Xray Reverse the destination server does this. In both cases, the user connects to the source server.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

In “Transport” you can choose `reality`, `xhttp`, `ws` or `grpc`, depending on your path. For a normal TLS path, `ws` is a starting option. Keep the advanced settings at the suggested value for the first test.

## Differences between transport methods

| Method | What is the difference? |
| --- | --- |
| `ws` | The connection goes over WebSocket on TLS. If you have a reverse proxy, the WebSocket path in the panel and the proxy must be the same. |
| `xhttp` | The connection is made with XHTTP requests. |
| `grpc` | The connection goes over gRPC on TLS. If you have a proxy between the two servers, it must support gRPC. |
| `reality` | It is another method for making a VLESS connection and does not need a separate TLS certificate for the tunnel itself. |

If the error is about the certificate or SNI, check the tunnel's domain name and certificate settings. The panel's own certificate is for the browser's connection to the panel.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. Choose the tunnel type according to your network's connection direction.
3. In “Tunnel engine”, choose Xray for “Direct” and Xray Reverse for “Reverse”.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If it does not connect in reverse mode, first check the destination server's access to the source server's control port. Then read the logs of both servers.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
