---
title: License and online check
description: Get a free license, understand the online check of a paid license, and know what happens if the panel cannot reach the license service.
---

This page says what a license is, how to get a free license, and how the online check of a paid license works. After reading it, you will know what happens if the panel cannot reach the license service and what you can do about it.

The panel's plan, limits and features are read only from the signed license. Until a license is active, the servers run no tunnels. So the Free plan needs a license too. You get the license from the Telegram bot [@Tunnelsazbot](https://t.me/Tunnelsazbot).

Each license is tied to one panel install. Each server's node also checks the license separately and keeps it on that same server.

## Get a free license

1. In the panel, go to the “License” page and click “Copy activation code”. This code is the ID of this panel install.
2. Open the bot with “Open the license bot” or from Telegram itself. The first time, the bot shows the terms of use. Read them and click “I accept the terms”. If the bot asks you to join a channel, join and click “I joined”.
3. In the bot, click “Add panel” and send the activation code.
4. The bot asks for the panel server's IP. Send the IP of your own Iran server, the one this guide calls `IP_IR`. Do not send the text `IP_IR` itself.
5. The bot issues the free license. If the panel has internet access, on the “License” page click “Fetch license automatically”. If it does not, copy in full the text the bot sends and put it in the “Apply license” box.

![The “License” page with the activation code and the automatic fetch button](../../../assets/shots/en/license.png)

Each Telegram account has only one free license. If you installed the panel again or on another server, instead of “Add panel”, [move the license](#move-the-license-to-another-panel).

The free license has no online check. Free-plan tunnels work even without the panel and without the license service.

## The License page

- **License status:** the plan, license ID, issue date, expiry and limits with the used amount. For a paid license, “Online check until” and “Last renewed” are shown too.
- **Activation code:** the code you send in the bot, and the “Fetch license automatically” button.
- **Apply license:** for the free license text, the answer to a manual request, or a renewal code from Support. The new license replaces the current one and the panel sends it to all servers.
- **Manual request text:** only for a paid license. It is explained [below](#when-there-is-no-route-to-the-license-service).
- **License on the servers:** the license status on each server.
- **Services that work:** when the plan does not fit all services, or the paid license is close to ending, here you set the order of the services. Services fit in the order of this list, so move the more important service up.

## License states

| Status | What it means and what to do |
| --- | --- |
| Active | The license is valid. |
| Not active | No license has been applied to this panel yet. Get the free license from the bot. |
| Expired | The paid plan term has ended and the panel and servers work with Free plan limits. Everything comes back with a renewal. |
| Not valid yet | The license start time has not arrived yet. The panel compares this time with the license service's time, not the server clock. Click “Fetch license automatically” again, and if it stays, message Support. |
| Revoked | Get a new license from the bot. |
| Invalid | The signature is wrong, the license belongs to another install, or the text is damaged. Copy the text again in full. |

If a paid license is temporarily suspended, the panel works with the Free plan until it is restored. To follow up, click “Support” in the bot.

## Online check

A paid license (Pro and Plus) has a 4-day “Online check”. Every few minutes the panel contacts the license service itself and silently renews the online check. If the panel cannot reach the service directly, it goes through one of its servers that can access it. The “License” page shows which route was last used.

:::tip[An example]
The online check is like a gym card that gets about 4 days of validity each time. The panel regularly contacts the service and every few hours the card is stamped again. If the panel's internet is cut, paid tunnels keep working for about 4 more days from the last stamp, meaning at least 3 days and a few hours. If the connection returns before that, the card is stamped again and nothing is cut.
:::

The bot does not send the paid license text. After a purchase, renewal or upgrade, the panel fetches the new license itself. To make it sooner, on the “License” page click “Fetch license automatically”.

The online check never goes past the end of the subscription. The server clock has no effect on it either, because the panel and servers get the license time only from the service's signed response.

### When the panel cannot reach the license service

If the online check is not renewed, these things happen in order:

1. **One day before the end:** the “License” page warns that if the panel does not connect by a certain time, paid tunnels stop. If you have turned on [Telegram alert](../telegram-alerts/), the same warning also comes to your own bot.
2. **At the end of the online check:** paid tunnels and anything beyond the Free plan limits stop. The servers do this themselves, even if the panel is not reachable. Until the connection is made, no new paid tunnel or paid feature can be created or changed either.
3. **When the connection is made again:** nothing has been deleted. All tunnels come back up by themselves.

So if you see the warning, check the panel server's internet, or make sure at least one of its servers can reach the license service. If the problem stays, message Support in the bot.

### After a reboot or restart

After a reboot (the server shutting down and starting up) or a restart (the panel or node program closing and opening again) of the panel or a server, paid tunnels wait for the first fresh check. If the panel can reach the license service, this takes only a few seconds. Free-plan tunnels do not wait.

A server that reboots while the panel is off gets its fresh check only through the panel. So paid tunnels on that server wait until the panel is turned on.

### When there is no route to the license service

If neither the panel nor any of its servers can reach the license service, the online check can be taken manually:

1. On the “License” page, in the “Manual request text” section, click “Make the request text”.
2. Copy the request text in full.
3. If Support has announced a nationwide internet outage, send the text in the bot. At other times, send it to Support.
4. The bot or Support returns an answer text. Put it in the “Apply license” box on this same page.

A few notes:

- The answer is only for that request and works for up to 3 days. Until you have entered the answer, do not restart the panel. If it restarts, make a new request text.
- During an announced outage, the bot answers only from the panel owner's account and at most once every 3 days per license. Each answer gives 4 days of online check, so if you send a new request every 3 days, paid tunnels do not stop.
- The panel also delivers the answer to all its servers.

If Support gives a “renewal code” for any reason, put it in the “Apply license” box too.

## One panel at a time

A paid license works on only one copy of the panel at a time. Copying the panel or its license to another server does not make it paid there. If the same panel is also turned on somewhere else, for example with a backup you restored on a new server:

- **If the previous copy has not connected to the license service for 24 hours,** meaning the previous server is off, the license moves to the new copy automatically. The bot reports it and its message has a “That wasn't me” button.
- **If the previous copy is still connected,** the license stays on it and the bot asks. With “Keep the new panel”, the license moves to the new copy. The previous copy stops its paid tunnels on its next call to the service, meaning within half an hour.
- **“That wasn't me”:** if the move was not your doing, click this button. The license goes back to the previous copy and the new copy no longer gets a check. If you clicked the button by mistake on your own server, message Support.

Until one of these two things happens, the new copy does not work as paid, and its “License” page says: “This license is now active on another copy of the panel”.

## Move the license to another panel

There are two ways:

- **Moving the same panel with a backup:** on the new server, first restore the backup and then run the installer ([Move the panel to a new server](../maintenance/#move-the-panel-to-a-new-server)). The activation code stays the same, and the license moves by the [One panel at a time](#one-panel-at-a-time) rule.
- **Moving to a fresh install:** if you installed the panel again, the activation code has changed. In the bot, click “Transport”, choose the previous panel, send the new panel's activation code, then the IP of the new panel server.

The free transfer limit per 30 days is 1 time for the free license, 10 times for Pro and 30 times for Plus. Beyond that, only Pro and Plus can be transferred, and each time a fee is deducted from the wallet, which the bot shows before confirmation. No license is transferred more than 3 times in 24 hours.

If you transfer a paid license to a panel that cannot reach the license service, the bot also sends a free license text to start it up. Use it to bring up the panel and connect a server to it that has access to the license service. The paid license arrives automatically through that same server.

## Next step

If the servers are connected and the license is active, [create the first tunnel](../quickstart/). For purchase and renewal, see [Plans and purchase](../plans/).
