---
title: Chisel
description: Chisel uses SSH over WebSocket and TLS to establish a tunnel.
---

Chisel uses SSH over WebSocket and TLS to establish a tunnel. For this engine, the panel shows the `wss` method.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

In “Transport”, choose the `wss` option. Leave the control port on the destination server open for TCP connections from the source server.

## Certificate and control port

Chisel uses SSH inside WebSocket and TLS. If the error is about the certificate, see that tunnel's log and check the path settings between the two servers.

The `TCP` control port is for the source server's connection. Choose the input port protocol according to the app. If you have a UDP service, WebSocket being up only shows the connection between the two servers. Test the app's own response from the user's side too.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `Chisel`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the tunnel does not come up, first check access to the TCP control port. If the port answers, see the error message and the logs on both servers.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
