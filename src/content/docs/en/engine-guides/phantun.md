---
title: Phantun
description: Phantun is for one UDP port.
---

Phantun is for one UDP port. Its transport method is `faketcp` and it does not encrypt the traffic.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

When you create it, set the service protocol to UDP and choose `faketcp`. If the traffic must be encrypted, use an app that encrypts the traffic itself or choose another engine.

## Network conditions

For this method, the destination server must have an `IPv4` address. The control port must be free and at least `1024`. To set it up, the panel uses the `TUN` capability and firewall settings on the servers. If the provider has limited these accesses, see the server error in the tunnel details.

Phantun also does not verify the identity of the connecting side. If the app has sensitive data, check the app's own encryption and authentication.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `Phantun`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the panel warns about the server's firewall rules, read that warning first. Then check the UDP app's response from the destination server.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
