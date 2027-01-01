---
title: Dashboard and statistics
description: See at a glance whether the servers and tunnels are healthy, and how much traffic each service uses.
---

The dashboard is the first page you see after signing in to the panel. This page says what each part of the dashboard and the “Statistics” page shows. After reading it, in a few seconds you will know whether everything is healthy or where to go.

## The four numbers at the top of the page

| Number | Meaning |
| --- | --- |
| Connected servers | How many servers out of all servers are connected to the panel right now. For example, “2 of 3” means one is not connected |
| Active tunnels | How many tunnels are carrying user traffic right now |
| Healthy services | How many services right now have at least one active tunnel that carries their traffic and are not stopped by the current plan |
| 24-hour traffic | The volume of traffic that all services moved in the last 24 hours |

## Is it healthy or not?

Under the numbers, one of these two titles appears:

- **“Everything is healthy”:** no server is disconnected and no tunnel has an error. Nothing needs to be done.
- **“A few things need a look”:** a list of problems appears, such as “1 server is not connected”, “1 service has no active tunnel” or “1 tunnel has an error”. Next to each item, the “Check” button takes you to that server or service.

Every problem you see here, find in [Troubleshooting](../troubleshooting/) with the same panel text.

## Traffic chart

The “Traffic” chart shows the traffic volume of all services in a range that you select above it: “1 hour”, “24 hours”, “7 days” or “30 days”. “Peak” is the highest speed seen in that range. It has two separate lines: “Download” is the data that reached the users, and “Upload” is the data the users sent.

Under the chart, the “Traffic per service” list appears. With the “Show traffic by” option, you can see “Traffic per source server” instead, meaning the combined traffic of all services you built on each source server.

:::note[How long is traffic kept?]
The panel keeps the traffic of the last 24 hours minute by minute, and the traffic of the last 30 days hour by hour. After that only the total of each day is kept, for about two years. See ranges longer than 30 days on the “Statistics” page.
:::

## Map and tunnel routes

On the map, each server is a dot: the panel server, other servers and “Disconnected” servers each have their own color. A server whose country is unknown does not appear on the map. Choose each server's country from “Edit” on that server's page ([Server management](../servers/#edit-server)).

The “Tunnel routes” section draws each tunnel as a line from the source server to the destination server. A solid line means that tunnel is serving right now and has the “Active” label. A tunnel that is ready but waiting has the “Backup” label, and a tunnel that does not work is red.

## Recent events

“Recent events” tells the latest switches and load balancing changes, such as “Automatic switch, because the tunnel went down” or “Load balancing: the tunnel is healthy again”. Next to each event its result is shown too: “Done”, “Rolled back” or “Failed”. The meaning of each result is in [Backup and load balancing troubleshooting](../troubleshooting/failover/).

## The “Statistics” page

The “Full statistics” button or the “Statistics” menu opens a page with more detail. It has three parts.

- **“Usage over time”:** select a range from one hour to one year, or pick two days from the calendar. The chart can be split by service, tunnel, source server, engine or port forward, as “Bars”, “Area” or “Donut”. With “Compare with the previous period” you see whether usage went up or down against the same length of time before it. Click a service to see the share of each of its tunnels.
- **“Service usage and caps”:** what each service and tunnel has used since you last reset it, and its data cap if it has one. See [Data cap and resetting usage](../services/#data-cap-and-resetting-usage).
- **“Port forwarding”:** the usage of each [Port forwarding](../port-forward/), ordered by the share of its data cap that it has used. Click one to open its chart.

Hold the pointer over a number to see its exact value in units of 1024 and of 1000. The panel counts with 1024, so a file that a website calls “262 MB” is 250 MB in the panel.

## Next step

For everyday tasks on each server, read [Server management](../servers/).
