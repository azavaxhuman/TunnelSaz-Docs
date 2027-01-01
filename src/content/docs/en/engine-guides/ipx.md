---
title: IPX
description: In the form, you see IPX under the name “IPX (raw IP)”.
---

In the form, you see IPX under the name “IPX (raw IP)”. Its methods depend on the protocols that the network between the two servers passes through.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

You can see the `icmp`, `ipip`, `gre`, `udp` and `tcp` methods in the form. Choose the option that fits your two servers' addresses and your network. For this engine, the target address must be the local address of the destination server itself.

## Network and app address

If you want the `udp` method, UDP access between the two servers is needed. The `icmp` method does not need a TCP or UDP port for the connection between the two servers. A firewall that checks the establishment of a TCP session may not accept the traffic of this engine's `tcp` method.

The `ipip` method uses a protocol that some networks block, sometimes in one direction only. For example, packets from the source server reach the destination server, but the answers are lost on the way back. The panel then shows the tunnel as “Disconnected”. No server setting fixes this, so try `tcp`, `icmp` or `udp` instead.

Enter the target address according to the form's restriction. First connect to the local app from the destination server itself, so the app's problem is not confused with the connection problem between the two servers.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Changing the IP address of packets

IPX can put another public IPv4 instead of the server's real address on the packets it sends, such as an address the firewall lets through. To do this, choose “Custom” in the “Source server address” or “Destination server address” list and enter the address. You can do it for only one side or for both. If the list stays on “Automatic”, the tunnel works with the servers' real addresses.

This works only if the server's datacenter lets such packets out. Before you create the tunnel, open “Packet IP test” on that server's page, enter the receiving server and the addresses, and click “Run the test”. Use only an address whose result is “It works with this IP”. If you test several addresses at once, check the count next to each one and use only an address whose packets arrived.

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose “IPX (raw IP)”.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the firewall refuses the traffic or the panel objects to the target address, check again the transport method and the address registered for each server.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
