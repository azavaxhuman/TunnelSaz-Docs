---
title: DNSTT
description: DNSTT is for a single-port TCP service.
---

DNSTT is for a single-port TCP service. It establishes the connection between the two servers over DNS.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

Before you create, prepare the tunnel's domain and the resolver. The DNS path must deliver requests for that domain to the destination server. The transport methods are `udp`, `doh` and `dot`. To start, choose a method that your resolver answers with.

## Differences between DNS transport methods

| Method | How does the source server reach the resolver? |
| --- | --- |
| `udp` | A normal DNS query over UDP |
| `doh` | DNS over HTTPS |
| `dot` | DNS over TLS |

This choice changes how the **source server reaches the resolver**. The **destination server** itself must answer for the tunnel's domain on `53/udp`. So even with `doh`, first check the DNS path and that port `53/udp` is free on the destination server. The destination app still has one TCP port.

If the names of the transport methods this engine offers are not familiar, see their plain meaning in [Transport method names in plain language](../../engines/#transport-method-names-in-plain-language).

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. In “Tunnel type”, choose “Direct”.
3. In “Tunnel engine”, choose `DNSTT`.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If the tunnel does not come up, first check that the DNS requests for the tunnel's domain reach the destination server. Create the service with one TCP port.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
