---
title: Kernel Forward
description: Kernel Forward is available in the tunnel form with the nat method.
---

Kernel Forward is available in the tunnel form with the `nat` method. It uses `nftables` and does not add encryption itself.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

Before you create, check that `nftables` is available on the source server.

## Difference from Kernel Link and port forwarding

Kernel Forward puts port forwarding rules on the source server. For this method, the destination server does not run a separate program for the tunnel. That is why the target address and port must be reachable **directly from the source server**. Check this before you create.

Kernel Link creates a network link between the two servers. If you want to manage it with only one server, use [Port forwarding](../../port-forward/).

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `Kernel Forward`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the service does not answer, first connect to the app's address and port from the destination server. Then check the user's access to the input port of the source server.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
