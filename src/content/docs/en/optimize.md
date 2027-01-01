---
title: Server optimization
description: See several kernel network settings from the panel, read the suggestions and apply or restore them with one button.
---

The “Server optimization” page checks several server network settings and says which are better for your tunnels. These settings belong to the server kernel, that is, the Linux operating system core through which all network traffic passes. After reading this page, you will know what each option does, exactly what changes before you apply it, and how to restore everything if you change your mind.

:::caution[These settings change the whole server]
These settings affect all programs on the server, not just the tunnels. Before the first change, the panel stores each setting's previous value on the server itself, and returns it with one button whenever you want.
:::

## Steps

1. In the “Server optimization” menu, select the server. Only a server that is online is checked. Up to this point nothing changes on the server.
1. The “Server and path check” section shows the kernel version, virtualization type and main network interface.
1. For a more precise suggestion, in “Measure the path with” select the other server of the tunnels and click “Measure the path”. If this server is the source server, the test runs from it to the selected server; if it is the destination server, the other way around. The result is something like this: “Iran server to foreign server path: 90 ms latency, 2% loss, speed ...”.
1. Choose the “Server role”: “Source server”, “Destination server” or “Both roles”. The panel guesses the role from this server's tunnels, and the suggestions depend on it.
1. Click “Select suggested” or turn each option on and off with its switch.
1. The “Changes to be made” section shows three values for each setting: “Now”, “After applying” and “Original value”. Read it.
1. Click “Apply changes” and confirm. The message “Server settings applied” means it is done.

The settings are saved on the server and remain after a reboot.

## Which role should you choose?

- **“Source server” or “Destination server”:** if you choose one of these, it is best to keep the server in that role only. Do not make a server tuned as a source the destination server of another tunnel, or the other way round.
- **“Both roles”:** for a server that is the source in one service and the destination in another. The settings of both roles are turned on together and do not conflict. Still, the traffic of both roles shares one line and one processor, so separate the roles if you have another server.

A tunnel being direct or reverse does not change the role. The server users connect to is always the source server. If the server now has both roles and you choose only one, the panel warns you and one button chooses “Both roles”.

## What does each option do?

Next to each option comes one of these labels: “Suggested”, “Optional”, “On” or “Already in effect” (the server already had this value). Under each option the reason for the suggestion is given too, such as “The path has 90 ms latency and 2% loss. On such a path, BBR usually increases TCP speed a lot.”

| Option | What it does | Which server it is for |
| --- | --- | --- |
| BBR | Sets the congestion control algorithm to BBR. Congestion control decides how fast TCP sends data. BBR is usually faster on long paths with a lot of loss | Both |
| Network buffers | Grows the TCP and UDP buffers up to 32 megabytes so speed is not wasted on a long path. Current larger values are not reduced | Both |
| Open files | Raises the limit of open files and simultaneous connections. Each user connection counts as an “Open files” | Server with many users |
| Incoming connection queue | Makes the queue of new connections longer so no connection is rejected when many users connect at once | Source server |
| Reuse of closed connections | Reuses the outgoing ports of connections that have just closed (`TIME_WAIT`) so they do not run out | Destination server |
| MTU probing | If large packets are lost on the path, TCP finds a smaller size by itself | Both, safe |
| Lower latency | Turns on TCP Fast Open and does not start a connection that has been idle for a while from zero | Both |

Think of the buffer as a bucket: on a path whose round trip takes long, the server must keep more data on the way so the line stays full. If the bucket is small, the server waits and the speed drops. After measuring the path, the panel gives the exact number: “To fill this path, about ... of buffer is needed, but the current cap is ...”.

:::note[MTU does not change]
MTU is the largest size of a packet on the network interface. The panel does not change MTU, because a wrong value may cut off your access to the server. If you have trouble with large packets, turn on “MTU probing”.
:::

## Restoring everything

“Restore everything to the original values” turns off all options and writes back the values that were on the server before the first change. By turning off one option and clicking “Apply changes”, only that one is restored too.

## If it did not apply

- **“This server does not allow changing kernel settings (usually LXC or OpenVZ servers). Nothing changed.”** Cheap servers are usually containers, meaning several virtual servers on one shared kernel. On these servers only the server provider can change kernel settings. If the “Server and path check” section has already said the server is a container, applying will likely be rejected.
- **“This server's kernel has no BBR, so nothing changed.”** Update the server's kernel or continue without BBR.
- **“This server's node is old ...”** First [update the node](../maintenance/#update-the-nodes).

## Advanced

The panel writes the settings into these files on the server so they remain after a reboot: `/etc/sysctl.d/90-tunnelsaz.conf`, `/etc/modules-load.d/tunnelsaz-bbr.conf` (for BBR only) and `/etc/security/limits.d/90-tunnelsaz.conf` (for “Open files” only). Each setting's original value is also kept in the node folder.

Before [removing the node](../maintenance/#uninstall) from a server, first click “Restore everything to the original values”. Removing the node does not delete these files, so the settings remain on the server.

## Next step

To see how much effect the settings had, see [Measuring speed and stability](../performance/).
