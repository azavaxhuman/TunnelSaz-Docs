---
title: Paqet and Paqet Plus
description: Paqet and Paqet Plus both use kcp.
---

Paqet and Paqet Plus both use `kcp`. Paqet Plus has more settings for the connection. The panel presents these two engines as experimental.

Paqet is in every plan, and Paqet Plus is in the Pro and Plus plans.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

In “Tunnel engine”, choose `Paqet` or `Paqet Plus`, and in “Transport”, choose `kcp`. For comparison, try the same service with the default settings on a test path.

## Difference between Paqet and Paqet Plus

Paqet Plus has options for several parallel connections and more settings such as `MTU`. To compare, start on the same two servers with an identical test service and first measure each version's default values.

The control port must be free and at least `1024`. If you set the IP version to `IPv4`, the destination server's address must also be IPv4. Check these two things before you change the speed settings.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose Paqet or Paqet Plus.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If one of the options does not connect, check the log on both servers. Access with a normal TCP connection alone is not a measure of whether this path is healthy.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
