---
title: My configs and tunnel testing
description: Keep your own v2ray links in the panel and test them directly or from inside a tunnel.
---

If your users connect with apps such as v2rayNG or Hiddify, each one has a “config”: a link that starts with `vless://` or `vmess://` and the like, and says where and how the app should connect. The “My configs” page keeps these links in the panel so you can see whether they really work, and from the same path the user takes. After reading this page, you can add and test a config and use the result to tell whether the problem is the tunnel or the config itself.

## Add a config

1. In the “Configs” menu, click the “Add config” button.
1. Paste the links in “Links”, one link per line. `vless`, `vmess`, `trojan` and `ss` links are accepted, up to 200 links at a time. A config without TLS or Reality is accepted too, and such a `vless` or `trojan` config gets the “Not encrypted” label. If a link is refused, the panel says which part of it is the problem.
1. “Name” is optional. If it is left empty, the name inside the link or the server address is used.
1. Click “Add configs”. Duplicate links are skipped.

The full link is saved only in the panel and is not shown again. So the panel is not a place to keep links for copying again; keep the original links somewhere else too. The whole panel keeps up to 500 configs.

## Add a subscription

A subscription is a link that has a list of configs behind it, like a link that panels such as 3x-ui or Marzban give to each user.

1. Click “Add subscription” and paste the “Subscription link”.
1. The panel opens the link and adds the configs inside it. Each subscription brings up to 200 configs, and the panel keeps up to 20 subscriptions.
1. The configs of each subscription are listed under that subscription's name.

Update the subscription whenever you want with “Refresh”. In “Edit”, you can also set “Automatic updates” to every 10 minutes, every 1 hour, every 6 hours, every 24 hours, or a custom number between 10 minutes and one week, or set it to “Off”. If an update fails, the panel tries again an hour later.

## Test a config directly

From each config's menu, click “Test the config”.

1. **“Test server”:** the test is done from this server. Usually the source server or the panel server.
1. **“Download address”:** the file used to measure the download speed. Choose one of the ready options or write a “Custom address”.
1. **“Seconds”:** the download duration. The default is 4 seconds. Another duration, from 1 to 15 seconds, is in the Pro and Plus plans.
1. Click “Start test”. The test takes up to a minute.

The chosen server runs the Xray program with this config and goes through four steps in a row: “Start Xray”, “Connect”, “Latency” and “Download”. The result is either “Working”, with a connection time, latency, jitter (latency variation) and download speed, or “Stuck at the ... step”. The “Xray log” under the result shows the exact error.

| Where it got stuck | Meaning |
| --- | --- |
| Start Xray | Xray did not start with this config: the link is incomplete or Xray does not recognize a setting in it. The “Xray log” tells the exact reason |
| Connect | The first request through the config got no response from the “Download address”. Either the config's server is not reachable, or the address, port or settings such as `uuid` and the password do not match that server |
| Latency | The first request got a response but the next requests did not. The connection is unstable |
| Download | It works but the file was not downloaded. Try another “Download address” |

:::note[Speed cap in the Free plan]
In the Free plan, the download speed is measured at most up to 10 megabits per second, and the result says the same: “The download speed in this plan is measured at most up to ...”. That means the config may be faster and this number is the measurement cap, not the real speed.
:::

## Test from inside a tunnel

This is the same “Speed test” in each tunnel's menu ([Service and tunnel management](../services/#each-tunnels-menu)) and is in the Pro and Plus plans. This time the config connects from the source server and from inside that same tunnel to the destination server, meaning the same path the user takes.

Example: your users connect to `IP_IR:18080` and Xray on the foreign server listens on port `8080`. Add a config with address `IP_KHAREJ` and port `8080` and run “Speed test” from the tunnel's menu. The panel itself takes the config to port `18080` of the Iran server and tests from inside the tunnel.

- **“Service port”:** on “Automatic”, the panel chooses a port of the service whose target port matches the config's port. If none match, choose the port yourself.
- Only a TCP service carries the v2ray config. In a UDP service this option is not available.
- Only a tunnel that is carrying traffic right now is tested. If you see the message “This tunnel carries no traffic right now. Switch to it first.”, switch to that tunnel first. In [Load balancing](../load-balancing/), every tunnel that is “In load balancing” is tested.
- A port behind a SOCKS5 gateway is not tested with a config for now.

If the config is “Working” in the direct test but not from inside the tunnel, the problem is the tunnel; see [Tunnel troubleshooting](../troubleshooting/tunnels/). If both fail, the problem is the config itself or the destination server.

### Test config for each service

In the Pro and Plus plans, on each service you can choose a “Test config” so that the “Tunnel test” window has it selected in advance. The service also shows the last result: “Last test with ...”.

## Other things to do with configs

- **Tunnel Finder:** in the Pro plan, [Tunnel Finder](../tunnel-finder/) can, instead of test traffic, test your own config from inside each TCP tunnel (“Test with my own config”).
- **Port forwarding:** in the Pro and Plus plans, the menu of each [Port forwarding](../port-forward/) has “Test with a config”. Choose a config whose server is the forward's target address. The server connects from this forward to the config's server and measures the speed. A forward is not tested for UDP.
- **Panel connection proxy:** if the panel cannot connect directly to a server, it can connect through one of your configs ([Edit server](../servers/#edit-server)).
- **Edit:** from each config's menu. You can change the name, server address, port and SNI, or paste a new link to replace every detail. The current link is not shown, for security. For a config that came from a subscription, only the name can change.
- **Delete:** from each config's menu. Deleting a config does not touch tunnels and services. Deleting a subscription also deletes the configs that came from it.

## Next step

To compare two tunnels with numbers, see [Measuring speed and stability](../performance/).
