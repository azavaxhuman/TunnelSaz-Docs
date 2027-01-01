---
title: WireGuard
description: WireGuard creates an encrypted link between two servers.
---

WireGuard creates an encrypted link between two servers. Over this link you can have a TCP or UDP service, and the link's control port is UDP.

## Before you create

Have two servers connected to the panel. Your app must run on the destination server itself, so the service's target address is `127.0.0.1`. Requests arrive through the link, so the app must listen on every address (`0.0.0.0`). An app that listens only on `127.0.0.1` does not answer.

In “Transport”, choose `udp`. Make sure WireGuard is available in the kernel of both servers and the destination server's UDP control port is reachable from the source server.

## Link between the two servers

The panel sets up the WireGuard link for this same tunnel. The user connects to the source server on the same input port of the service. Using this service does not require installing WireGuard on the user's device.

If the error is at link setup time, check the logs of both servers to see that WireGuard is available in the kernel. If the link is up but the app does not answer, check the destination server's access to the target address and port.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `WireGuard`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the tunnel has an error, check that the kernel of both servers supports WireGuard and that the firewall does not block the UDP control port.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
