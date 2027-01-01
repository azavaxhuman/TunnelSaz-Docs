---
title: MasterDnsVPN
description: MasterDnsVPN carries one TCP port between two servers through DNS.
---

MasterDnsVPN carries one TCP port between two servers through DNS. Its transport method is `dns`.

MasterDnsVPN is in the Pro and Plus plans.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

Before you create, prepare the tunnel's domain and the resolver. The DNS requests for that domain must reach the destination server, and port `53/udp` on that server must be reachable for this.

## Domain and resolver

In DNS, delegate the tunnel's subdomain to a server name that answers DNS on the destination server. The address registered for that name must reach the destination server. Then check that the resolver sends the domain query along that same path.

Reserve port `53/udp` for a DNS tunnel. If another DNS service has taken it, resolve the conflict first. On the service side too, define only one TCP port.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `MasterDnsVPN`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the tunnel does not start, check that the resolver answers for the tunnel's domain and that another service on the destination server's DNS port does not conflict with it.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
