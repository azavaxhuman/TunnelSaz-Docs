---
title: Privacy
description: What data the TunnelSaz panel, servers and bot send where, and what is kept.
---

The TunnelSaz panel and servers run on your own servers. This page says what data goes out of them and what the license bot keeps.

## What stays on your own servers

These do not leave your servers:

- The list of servers, addresses, services, tunnels and forwards
- User traffic and traffic statistics
- Configs and subscription links
- Logs, backups, admin accounts and passwords

The license service does not receive your list of servers. Adding and removing a server makes no contact with it either. But if the panel reaches the service through one of its servers, the IP of that server is seen and recorded as the request IP. Each request also has a random number for each paid server, so the approximate number of these servers can be seen from it.

## What the panel sends to the license service

Every few minutes, the panel connects to the license service to get a license and renew [Online check](../license/#online-check): directly, through a domain that only forwards the request, or through one of its servers. Each request is signed with the panel's own key and has these:

- The panel install ID, which is the activation code
- The panel IP. The service also sees the IP the request came from.
- The hash of the panel server's machine ID. The ID itself is not sent.
- The panel version
- The license ID and the online check the panel currently has
- The request time and several one-time random numbers for the panel and its servers
- A short encrypted report about the install's health, for example whether the panel files match the released version or not

The license service's answer is signed and also has the latest panel version number. With it, the panel only shows the update message and does not download or install anything itself.

For each panel, the license service keeps the places it has been seen from, that is, the panel IP, the request IP and the machine hash, each with the first and last time seen. This is for the [One panel at a time](../license/#one-panel-at-a-time) rule and for finding license copies. A place not seen for 90 days is deleted, but the machine hash of a panel that has a license remains.

## What the bot keeps

The bot [@Tunnelsazbot](https://t.me/Tunnelsazbot) keeps these for issuing and supporting licenses:

- Your Telegram account's ID, username and language
- The install ID and IP of the panels you have registered
- Orders, payments, transaction hashes, receipts you send and wallet transactions
- Messages, pictures and files you send to “Support”
- The days on which you looked at the prices or started a purchase. Only the name of the step and its time are kept, never the text of your messages, and they are deleted after 90 days
- Short notes that support writes to follow up on your request

The bot also makes daily sales figures from these, such as the number of purchases each day. They are only numbers, contain nobody's name or ID, and are not deleted.

Cryptocurrency payments are recorded on that cryptocurrency's public network and can be seen by everyone.

## Other connections

- **Telegram alert:** alerts are sent with your own bot and to the chat ID you gave, not with our bot. The panel connects to `api.telegram.org` directly or through one of its servers.
- **Server country:** to show its place on the map, each server asks for its own country from the trace service of Cloudflare.
- **Config test and path measurement:** by default, these tests use the public Cloudflare and Google addresses for the test download. In the test settings, another address can be given.
- **Let's Encrypt certificate:** only if you choose it yourself.
- **Install and update:** online install gets the files from the official TunnelSaz release. In server install with “Panel command” or the offline method, the server takes the file from the panel itself or from its own folder.
- **Support bundle:** the file you create on the “Logs” page reaches us only when you send it yourself. In this file, the servers' names appear instead of their addresses, unless you turn on the option to include addresses.

## Question

For any question about your data, click “Support” in the bot.

This text may change at any time. Continuing to use TunnelSaz means you accept the new version.
