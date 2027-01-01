---
title: Slipstream
description: Slipstream carries one TCP port between two servers over DNS.
---

Slipstream carries one TCP port between two servers over DNS. The app behind the tunnel must have its own authentication, because Slipstream does not verify the identity of the connecting client.

Slipstream is in the Pro and Plus plans.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

Before you create, prepare the tunnel's domain and the resolver. Make sure the DNS requests reach the destination server and port `53/udp` is reachable for this engine.

## Before testing with real traffic

Slipstream also uses `53/udp` on the destination server. If you have set up DNSTT or MasterDnsVPN on that same server, see before you create which service has this port.

For testing, use an app that checks user sign-in itself. After the tunnel comes up, test the app's response and authentication from the user's side.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `Slipstream`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If you get no result, first check the DNS path, then the destination server's own access to the app's port.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
