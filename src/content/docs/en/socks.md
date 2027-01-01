---
title: SOCKS5 gateway
description: Open a service or forward port only to someone who has the SOCKS5 username and password.
---

A SOCKS5 gateway is like a guard at the door of the input port. The port has the same usual destination, but it only lets in someone who signs in with the correct username and password. This page says when the gateway is useful and how to turn it on. This feature is in the Pro and Plus plans ([Plans](../plans/)).

SOCKS5 is an old and simple proxy protocol that many apps, including Xray, know. The TunnelSaz gateway only uses its sign-in part:

- The address the app asks for in the SOCKS5 request is not read. After a correct sign-in, the connection always goes to that port's same target address and target port. So you cannot use this port like a normal proxy to open websites.
- A connection whose sign-in is rejected never reaches the tunnel or the target address. From one IP, after 5 failed sign-ins in 10 minutes, no connection is accepted for up to 15 minutes.
- Only TCP connections pass. UDP does not work over SOCKS5.

:::caution[SOCKS5 does not encrypt anything]
The username, password and traffic in SOCKS5 are sent without encryption. Anyone who sees the connection path can read them, and this protocol is easy to detect. The gateway is there so strangers do not pass through your port, not to hide traffic.
:::

## Turn on the gateway

The gateway is separate on each port row, both in the service's ports and in [Port forwarding](../port-forward/).

1. In the “Create tunnel” or “Edit service and ports” form, or in the port forwarding form, turn on the “Sign in only with SOCKS(5)” switch under the port row.
1. Enter the “SOCKS(5) username” and “SOCKS(5) password”, or click “Generate new password”.
1. If only specific IPs should connect, write them in “Only these addresses (optional)”, one IP or network per line, up to 32 entries. If left empty, anyone who has the password can connect.
1. Save.

When you turn on the gateway, if you have not chosen the port's listen address yourself, the panel sets it to `127.0.0.1`. That means the port is reachable only from inside the source server itself. If the port must also be reachable from outside the server, change the listen address. In this case the panel says “This port is also reachable from outside the server...” and the username and password become mandatory.

A port with a gateway gets the “SOCKS(5)” label in the panel. Next to it, the “SOCKS(5) connection” button offers “Copy SOCKS(5) link” and “Copy Xray sample”.

The gateway works with every engine. The only exception is Kernel Forward over IPv6.

## When is it useful?

The “SOCKS(5) connection” window explains three cases:

- **Xray on this same server:** Xray runs on the Iran server and has an outbound to the destination server, for example VLESS to an inbound in 3x-ui. Pass that outbound's traffic through this SOCKS5. The port stays on `127.0.0.1` and is not visible from outside. A simple socks outbound that opens websites directly does not work, because the inbound behind the tunnel does not understand SOCKS5.
- **The user's app from outside:** the port is open on the public address. The user's app must send its inbound's own protocol inside this SOCKS5, for example with a proxy chain or `dialerProxy` in the app.
- **Forward to a server without TunnelSaz:** the forward's destination stays the same (for example 3x-ui on another server), but only someone who has the SOCKS5 password passes through this port.

[Test a config from inside a tunnel](../configs/#test-from-inside-a-tunnel) does not work on a port that has a gateway for now.

## Next step

For the full service ports form, see [Service and tunnel management](../services/#edit-the-service-and-ports).
