---
title: "Rathole Plus"
description: "Rathole Plus works in the same way: the destination server starts the connection to the source server."
---

Rathole Plus works in the same way: the destination server starts the connection to the source server. You see it in the engine list under a separate name.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

To start, choose `tcp` or `noise`. For `tls`, `ws` and `wss`, both servers must be `amd64`.

## Difference from Rathole

The control port is on the source server in both versions. Rathole Plus has a few extra settings. For example, it can adjust the number of ready connections to the service load, or check that the destination app is reachable before sending traffic. These options appear in “Advanced settings”.

To compare speed, use the same two servers and one shared transport method. If you run `ws` or `wss` behind a reverse proxy, keep the WebSocket path the same in the form and in the proxy settings.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Reverse”.
3. In “Tunnel engine”, choose `Rathole Plus`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the option is disabled, read the reason under its name. If it does not connect, check the source server's control port from the destination server.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
