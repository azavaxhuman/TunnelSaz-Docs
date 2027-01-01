---
title: Hysteria 2
description: Hysteria 2 uses QUIC over UDP for the connection between the two servers.
---

Hysteria 2 uses QUIC over UDP for the connection between the two servers. The control port is on the destination server, even when the service protocol is TCP.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

For the first test choose `quic`. If you also see `salamander` in the form, this method still needs UDP access to the control port.

## If it keeps disconnecting

First get a test connection with the default settings. If you set a manual value for the send and receive speed in “Advanced settings”, change one at a time and run the same test again. A bigger number does not increase the network capacity.

If the connection is not made at all, first check the UDP control port from the source server. If the tunnel is active but the service does not answer, connect to the app itself from the destination server.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `Hysteria 2`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the service does not come up, check UDP access to the control port from the source server. The TCP port being open alone does not mean that UDP also passes on the same port number.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
