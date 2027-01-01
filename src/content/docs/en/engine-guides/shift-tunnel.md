---
title: Shift Tunnel and Shift Tunnel Reverse
description: TunnelSaz’s own engine, which makes the connection between two servers look like visiting an HTTPS site.
---

TunnelSaz built Shift Tunnel itself for difficult routes. From outside, the connection between the two servers looks like a real browser visiting an HTTPS site. If someone opens the address and control port in a browser, they see only an ordinary website. Your traffic, both TCP and UDP, goes through this one connection.

With Shift Tunnel the source server starts the connection, and with Shift Tunnel Reverse the destination server does. In both cases, the user connects to the source server.

This engine is in the Pro and Plus plans.

## Before you create

Have two servers connected to the panel. From the destination server, have access to the service's target address and port.

This engine's transport is `https`, and the panel makes the certificate and password for each tunnel. The server that starts the connection needs the other side's address as an IP, not a domain. In the “Connect” step, leave the control port empty so the panel takes port `443`, which suits the look of a website best. If `443` is not free, the panel picks another port.

## What does it give you?

- **Both directions:** the source or the destination server connects, whichever works on your route. If both work, try “Direct” first. In our tests, downloads were slower with the reverse tunnel.
- **TCP and UDP together:** several ports share one connection.
- **Quick start:** the connection between the servers is ready in advance, so new connections open quickly.
- **Automatic recovery:** if the route drops or freezes, the tunnel reconnects by itself.
- **Closed to strangers:** it connects only to the target addresses you set in the service.

:::note[What does it not hide?]
The panel makes the certificate of this website, and no trusted company has signed it. Someone who connects to the port and looks at the certificate can see that, and a browser shows a certificate warning. No engine is a sure way past filtering.
:::

## For the best speed

All traffic goes through one connection, so the TCP settings of both servers matter. In [Server optimization](../../optimize/), turn on BBR and network buffers on **both servers**. Keep “Simultaneous connections” in the “Advanced” step at 1, and raise it only if the route has heavy loss.

## Create a tunnel

1. In “Tunnels”, click “Create tunnel” and specify the two servers.
2. Choose the tunnel type according to your network's connection direction.
3. In “Tunnel engine”, choose Shift Tunnel for “Direct” and Shift Tunnel Reverse for “Reverse”.
4. Check the transport method, input port and target address and port. If the panel needs a control port for this method, check it in the “Connect” step.
5. In “Review”, click “Create tunnel”.

The details of each step are in [Create the first tunnel](../../quickstart/).

## Check the result

In “Tunnels”, see the tunnel's status. Then from the user's side, connect to the input port of the source server and check the response from the destination app.

If it does not connect in reverse mode, first check the destination server's access to the source server's control port. Then read the logs of both servers.

## Next step

To compare this tunnel with other tunnels, see [Measuring speed and stability](../../performance/).
