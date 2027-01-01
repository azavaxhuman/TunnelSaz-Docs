---
title: Create the first tunnel
description: Create a service with one tunnel for an app on the foreign server and see from the user's side that traffic passes through it.
---

With this page you create your first service with one tunnel and check from the user's side that it works. After that, you will know what each step of the “Create tunnel” form asks. This form creates one service with its first tunnel.

The example is the same standard example of the guide: an app on the foreign server (`IP_KHAREJ`) answers on port `8080`, and users must reach it through port `18080` of the Iran server (`IP_IR`).

## Prerequisites

- On the “Servers” page, the Iran server and the foreign server must both be “Connected”. If they are not yet, see [Install panel](../install-panel/) and [Install node](../install-node/).
- The panel license must be active. If it is not, [get the Free license](../license/#get-a-free-license).
- The app must run on the foreign server and answer on port `8080` on that same server.
- Port `18080` on the Iran server must be free and users must be able to connect to it.

:::tip[Do you not have an app on the foreign server yet?]
For a test, a simple test site is enough. Sign in to the foreign server with `ssh` and run this command. While the terminal window is open, the foreign server on port `8080` shows only the sentence `TunnelSaz test OK`. This site is open only on `127.0.0.1`, so from outside it is reachable only through the tunnel. When you are done, turn it off with `Ctrl+C`.

```sh
mkdir -p /tmp/tunnelsaz-test && cd /tmp/tunnelsaz-test && echo "TunnelSaz test OK" > index.html && python3 -m http.server 8080 --bind 127.0.0.1
```
:::

:::tip[How do I know whether port `18080` is free?]
On the Iran server, run this command. If it gives no output, the port is free. If it shows a line, another program is using this port and you must choose another number, for example `18081`.

```sh
ss -ltn | grep ':18080 '
```
:::

## Create a tunnel

1. On the “Tunnels” page, click “Create tunnel”.
1. In the “Protocol” step, choose `TCP`.
1. In the “Servers” step, set the Iran server as “Source server” and the foreign server as “Destination server”. The source server is the place users connect to.
1. In the “Tunnel type” step, choose “Reverse”. To build a tunnel, the two servers connect to each other on a separate port called the “Control port”. In a “Direct” tunnel, the Iran server connects to the foreign server's control port, and in a “Reverse” tunnel, the foreign server connects to the Iran server's control port. If the Iran server's firewall does not allow this connection, try “Direct”. A firewall is a guard on the server that lets in only connections to the ports opened for it. The difference between the two types is in [Tunnel types and choosing an engine](../engines/).
1. In the “Tunnel engine” step, choose the `Rathole` engine from “Free engines”.
1. In the “Connect” step, choose the `tcp` transport method. Transport method means how the traffic between the two servers is packaged. It is different from the “Protocol” of the first step: that was your app's protocol, and this is the method by which the two servers connect to each other. Then see the control port. In a reverse tunnel, the foreign server must be able to connect to this port on the Iran server. This port is different from the “Node port” (`28443`): the panel uses the node port to talk to the node, and the tunnel itself uses the control port.
1. In the “Advanced” step, change nothing. The defaults are fine for a start.
1. In the “Ports” step, set the input port to `18080`. Leave the target address at the default `127.0.0.1` and the target port at `8080`. `127.0.0.1` means “this same server”. Because the app is on the foreign server itself, the foreign server delivers the data to itself.
1. In the “Review” step, see the “Service name”. The panel suggests it from the servers and the port. If you want a shorter name so you can find the service later in the “Tunnels” list easily, change it. Then click “Create tunnel”.

![The “Create tunnel” page with the “Review” step, input port 18080 and target 127.0.0.1 with port 8080](../../../assets/shots/en/quickstart.png)

## Check the result

On the “Tunnels” page, the tunnel's status must be “Active”. Now run this command from a computer outside these two servers, for example your own computer. Only replace `IP_IR` with your own Iran server's IP. `curl` is in the Linux and macOS terminal and in the Windows 10 and 11 Command Prompt. In Windows PowerShell, write `curl.exe` instead of `curl`. This command asks for the page like a browser, but shows the answer as text.

```sh
curl --fail --show-error --max-time 10 http://IP_IR:18080/
```

If you see the same answer that the app on the foreign server gives, the tunnel works. If you have started the test app above, you will see the sentence `TunnelSaz test OK`. You can also open this same address in the browser. This command is only for an app that answers with HTTP, that is, the language of websites. If your app is not HTTP, connect to `IP_IR` and port `18080` with the same app your users use.

## If the service did not answer

1. With `ssh`, sign in to the foreign server and see whether the app answers on the server itself. If you get no answer here, the fault is not the tunnel. First fix the app.

   ```sh
   curl --max-time 5 http://127.0.0.1:8080/
   ```

1. In the panel, open the tunnel details and read the error message and the logs of both servers. A log is a booklet in which the program writes every action it took and every error it hit.
1. If the tunnel is “Active” and only users cannot reach it, check the input port and the firewall of the Iran server.

To separate a control port error from a target address error, see [Fix connection errors](../troubleshooting/).

## Next step

See which engine works better on the path between the Iran server and the foreign server: [Tunnel Finder](../tunnel-finder/). To edit, restart or add a second tunnel to this same service, see [Service and tunnel management](../services/).
