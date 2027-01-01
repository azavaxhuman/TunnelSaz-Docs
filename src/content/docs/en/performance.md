---
title: Measuring speed and stability
description: To choose a tunnel, measure latency, transfer speed and outages separately.
---

This page says what each measurement number shows and how to compare two tunnels fairly. After reading it, you can choose, between two tunnels of a service, the one that fits your work.

A tunnel may carry large files quickly, but short requests get their answer late. In services where the user waits for an answer, the time to get the first answer matters more. In file transfer, the amount of data that arrives each second matters more.

## What does each number show?

| Number | What it measures | Where it is useful |
| --- | --- | --- |
| Round-trip time (RTT) | Time from sending a test request until the answer arrives | Short, back-to-back requests |
| Transfer speed | Volume of data received divided by transfer time | Download, upload and long transfers |
| Latency variation | Change in answer time between samples | Voice, video and services where the user waits for an answer |
| Errors and outages | Share of failed tests and duration of outages | Finding a tunnel that sometimes stops working |

Suppose tunnel A has a speed of **42 megabits per second** and a latency of **62 milliseconds**, and tunnel B has **76 megabits per second** and **94 milliseconds**. Tunnel B carries more data each second and tunnel A answers sooner. The choice depends on what your users do with the service.

:::tip[How do I read megabits and milliseconds?]
Every 8 megabits is one megabyte. So a tunnel with a speed of 76 megabits per second carries a 100-megabyte file in about 11 seconds. A millisecond is a thousandth of a second: a latency of 62 milliseconds means each message and its answer together take a little more than one twentieth of a second. For gaming and voice calls, a latency under 100 milliseconds is good.
:::

## Measurement tools in the panel

The panel has three tools, and each measures one thing:

| Tool | What it measures | Where it is |
| --- | --- | --- |
| Benchmark | The server's own performance, and the direct path between two servers without a tunnel | The “Benchmark” menu |
| Tunnel speed test | A v2ray config from inside that same tunnel, the same path the user takes (Pro and Plus) | Each tunnel's menu, [My configs and tunnel testing](../configs/#test-from-inside-a-tunnel) |
| Tunnel Finder | Several engines and transport methods between two servers, to find the best one | The “Tunnel Finder” menu, [Tunnel Finder](../tunnel-finder/) |

The usual right order is this: first use the benchmark to see how much the path itself can do, then use Tunnel Finder to find a suitable tunnel, and last use the tunnel speed test to see what the user really gets.

### Server benchmark

“Server performance” runs on the server itself and without the network. Select the server and click “Run server test”. The test takes about 15 seconds. During this time the server CPU is kept busy and 64 megabytes are written to disk and then deleted, so do not run it at a busy hour.

- **“SHA-256 on one core” and “on all cores”:** CPU speed. If the number for all cores is not much bigger than for one core, the cores are shared among several virtual servers.
- **“AES-GCM encryption”:** most tunnels encrypt traffic with this method. If this number is lower than the server's internet speed, the CPU is the tunnel's speed limit. If next to “Hardware AES” it says “No, encryption is slower”, encryption is slower on this server.
- **“Memory copy”, “Disk write” and “Time per fsync”:** slowness of memory and disk. This matters for logs and the panel database.

### Path benchmark

“Path quality between two servers” connects directly, without a tunnel, from the source server to the destination server. The result is the limit for any tunnel you build between these two servers, because a tunnel adds nothing to the path's speed.

1. Choose “Source server” and “Destination server”. They must be two separate servers.
1. Choose “Protocol”. TCP measures latency and speed. UDP also shows packet loss, which matters for UDP and KCP tunnels.
1. Choose “Duration of each test”. A longer test is more accurate but uses more traffic.
1. Click “Run path test”.

For the duration of the test, the destination server opens a port between `29000` and `29999`. If a firewall is on on the destination server, this range must be open to the source server. If the result says “Part of the path test did not run” and it stopped at the “Connect” step, first check this.

UDP packet loss above 1 percent affects UDP tunnels. If “UDP download” is much lower than “TCP download”, the network limits the UDP path and TCP tunnels are better for these two servers.

### Comparing before and after a change

The result of each run comes next to the previous run of the same server or the same path. With “Compared to”, choose one of the 10 previous runs. A green number means better and red means worse. So before any change, for example before [Server optimization](../optimize/), run it once and after it once again.

The results are kept only in this browser, not in the panel. They are not visible in another browser or after clearing the site data. With “Share as image”, you can take a picture of the result.

## Measure two tunnels under the same conditions

1. For both tunnels, use the same two servers, the same target address, the same test duration and the same transfer direction. Write down the download and upload result separately.
1. Measure connecting, the app's answer and transfer speed separately for each tunnel.
1. Repeat the test several times, including at busy hours. Put the median and the 95th percentile of latency next to the number of failed tests. The median is the number that half the tests were below. The 95th percentile means 95 tests out of every 100 were faster than it, so it shows how slow things get in the worst normal moments.
1. Before choosing, send a request from the user's network to the input port of the source server and see the app's answer. The test between two servers measures only the distance between the two servers.

## What affects speed?

The network path, bandwidth (the highest speed the server's internet allows), CPU load, network congestion and protocol overhead (the extra data each transport method sends next to the main data for packaging) affect the result. On the same two servers, changing the engine may lower latency and at the same time lower transfer speed. Compare the engines that fit your service on that same service.

## Next step

If your service has several tunnels, you can make one the backup of another or spread the load between them: [Automatic backup route](../failover/) and [Load balancing across tunnels](../load-balancing/).
