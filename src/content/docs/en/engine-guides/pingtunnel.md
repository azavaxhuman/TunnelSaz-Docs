---
title: PingTunnel
description: PingTunnel carries the traffic of one TCP or UDP port between servers over ICMP.
---

PingTunnel carries the traffic of one TCP or UDP port between servers over ICMP. If your service has several ports, you must choose another engine.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

In “Transport”, choose `icmp`. Before you create, make sure ICMP communication between the two servers works.

## Service protocol

For that one port, choose one of `TCP` and `UDP`. If the app needs both protocols or several ports at the same time to work, find another option in [Tunnel types and choosing an engine](../../engines/).

To test UDP, choose an app that gives a clear response to the test request. A normal ping reply is only part of checking the connection.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `PingTunnel`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If you have a ping reply but the service does not answer, check the tunnel status and the destination app's response separately. A ping reply alone does not confirm that service traffic passes.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
