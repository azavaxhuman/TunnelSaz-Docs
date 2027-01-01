---
title: Logs and support bundle
description: Read the panel, each server's node and each tunnel's log from the panel itself, and create a bundle for Support.
---

A log is a notebook in which each program writes its actions and errors line by line, with the time of each. When something does not work, the reason is usually written in the log. This page says where in the panel to see each part's log, how to find the important lines, and how to create a bundle for Support.

## The “Logs” page

In the “Logs” menu, first choose “Source”:

- **“Panel”:** the log of the panel program itself. For a sign-in, backup, update or Telegram alert problem.
- **A server:** then in “Which part of the server” choose whether to see “Node program” (connecting to the panel, node updates, tunnel health and switches) or “A tunnel” (the output of that tunnel's engine on this same server).

Logs are not saved anywhere and are read from the server at that moment. That is why the log of a server that is not connected to the panel right now cannot be seen, and the panel says “This server is not reachable right now”. In this case, read the log on the server itself ([See the log of both servers](../troubleshooting/#see-the-logs-of-both-servers)).

## Find the important line

- **“Lines”:** how many last lines of the log to show: 200, 500, 1000 or 2000.
- **“Time range”:** “Last 15 minutes” through “Last 24 hours”, or “Everything kept”.
- **“Log filter”:** in the “All” mode all lines are shown. By clicking one of the levels “Error”, “Warning”, “Info” and “Debug”, only that level remains, and then you can also check the other levels. For example, “Error” and then “Warning” set most ordinary lines aside.
- **“Search”:** write a word such as `error`, a service name, or a port number. Search is only in the lines that are loaded right now.

The log is live and new lines are added by themselves. If you want to read a line carefully, click “Pause”. Lines that arrive during this time are kept and shown with “Resume”. “Download text” downloads these same lines as a text file.

You can also see each tunnel's log from that tunnel's card on the “Tunnels” page (the “Logs” button). There you switch between “Source server” and “Destination server”. Read the log of both sides, because the error usually shows on only one side.

:::note[Admin with the “Viewer” role]
An admin whose role is “Viewer” sees logs only when the panel owner has turned on “Can see logs” for them ([Admins](../panel-admins/)). Otherwise the page says “Your role is “Viewer””.
:::

## Support bundle

If Support asks for a log file to find the problem, you do not need to collect the logs one by one. At the bottom of the “Logs” page is the “Support bundle” section:

1. If Support asked, turn on “Include server addresses”. Normally, the server name is written instead of the address and domain.
1. Click “Create and download support bundle”. A compressed file (zip) is downloaded.
1. Send this file to [@Tunnelsazbot](https://t.me/Tunnelsazbot) with “Support”.

This bundle has the versions, the status of servers and services, and the recent logs. It does not contain tokens, keys, passwords, psk or config links, and the panel does not send it anywhere itself. The panel keeps the bundle under 20 megabytes, so it is usually sent in the bot. If the panel says the bundle was bigger than 20 megabytes even without the server logs, write this same thing to Support in the bot. Only the panel owner can create this bundle.

## Next step

To find out from the panel's message where the problem is, see [Troubleshooting](../troubleshooting/).
