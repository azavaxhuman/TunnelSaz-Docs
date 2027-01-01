---
title: WaterWall
description: WaterWall encrypts the traffic between two servers over one TCP connection.
---

WaterWall encrypts the traffic between two servers over one TCP connection. The service's UDP traffic can also pass through that same TCP control port.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

In “Transport”, choose `tcp`. From the source server, check that the destination server's TCP control port is reachable.

## Control port and service port

If you have a UDP service, check that same TCP control port for the connection between the servers. On the user side and on the destination app, measure UDP access to the service ports.

WaterWall encrypts the traffic between the two servers. If users connect to the app with HTTPS, also set up HTTPS on the app itself or its reverse proxy.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `WaterWall`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the UDP service does not work but the tunnel is up, check the destination server's access to the app's UDP port separately.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
