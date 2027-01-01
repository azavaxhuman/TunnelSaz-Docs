---
title: License
description: A license that does not become active, an online check that does not renew, paid tunnels that have stopped, and the messages on the “License” page.
sidebar:
  order: 6
---

You see the messages on this page on the panel's “License” page. If you do not know what the online check is, first read [License and online check](../../license/).

## License “Not active”

**Symptom:** no tunnel runs and the “License” page says the license is “Not active”.

**Why it happens:** every panel, even on the Free plan, needs a license. Until the license is active, the servers run no tunnels.

**What to do:** [Get the free license](../../license/#get-a-free-license). Send the activation code from that same “License” page to the bot.

**How to know it worked:** the “License” page shows the plan, and the tunnels become “Active” a few seconds later.

## “This panel is not active in the bot yet.”

**Symptom:** after clicking “Fetch license automatically”, this same message appears.

**Why it happens:** this panel's activation code is not registered in the bot yet.

**What to do:** send the activation code to the bot [@Tunnelsazbot](https://t.me/Tunnelsazbot) and then click “Fetch license automatically” again.

**How to know it worked:** the message goes away and the plan is visible on the “License” page.

## “The license was not fetched automatically.”

**Symptom:** after clicking “Fetch license automatically”, this same message appears.

**Why it happens:** neither the panel nor any of its servers reached the license service. Usually the panel server's internet access to the outside is limited.

**What to do:** check the panel server's internet, or make sure at least one of its servers is “Connected” and has a path to the open internet. The error details are in the panel log:

```sh
sudo tunnelsaz-panel logs
```

**How to know it worked:** “Fetch license automatically” finishes without an error.

## “The panel has not connected to the license service for a while.”

**Symptom:** the “License” page says: “The panel has not connected to the license service for a while. If it does not connect by …, paid tunnels … will stop.”

**Why it happens:** the online check renews every few hours and this time it did not renew, because the panel and its servers did not reach the license service. Nothing has stopped yet.

**What to do:** by the time the message gives, fix the internet connection of the panel or one of its servers. If there is no way, send a [Manual request](../../license/#when-there-is-no-route-to-the-license-service).

**How to know it worked:** the message goes away and “Online check until” shows a new date.

## “Paid tunnels are stopped until contact is made.”

**Symptom:** the “License” page says this, and tunnels with paid features are “Stopped”.

**Why it happens:** the online check has expired and did not renew. Nothing was deleted. Until a new check arrives, no paid tunnel or paid feature is created or changed.

**What to do:** like the section above, fix the connection of the panel or one of its servers to the license service, or send a [Manual request](../../license/#when-there-is-no-route-to-the-license-service).

**How to know it worked:** the message goes away and the paid tunnels become “Active” again on their own.

## After a reboot, a server's paid tunnels do not come up

**Symptom:** after a server reboots, its free tunnels are on but its paid tunnels are off.

**Why it happens:** after a reboot, that server's node waits for a new online check, and it gets this check only through the panel.

**What to do:** make sure the panel is on, that server is “Connected” in “Servers”, and the panel reaches the license service. If the server is “Unreachable”, see [Server and node](../servers/#the-server-is-unreachable).

**How to know it worked:** a few seconds after the server becomes “Connected”, its paid tunnels become “Active”.

## “This license is active on another instance of the panel right now…”

**Symptom:** the “License” page shows this message.

**Why it happens:** the same panel is also on somewhere else, for example you restored its backup onto another server and the previous server is still on. Each license works on only one panel at a time.

**What to do:** see [One panel at a time](../../license/#one-panel-at-a-time) and choose in the bot the panel you want to keep. Turn off the other panel.

**How to know it worked:** the message goes away from the panel you kept.

## “This panel's license was moved to another panel in the bot.”

**Symptom:** the “License” page shows this message.

**Why it happens:** you, or someone with your Telegram account, moved the license to another panel in the bot.

**What to do:** if you moved it yourself, nothing needs to be done. If not, click “Support” in the bot and explain the matter.

**How to know it worked:** support clarifies the status for you.

## “This license belongs to another panel install.”

**Symptom:** you entered the license text by hand and this message appeared.

**Why it happens:** the license text does not belong to this panel. Usually because you reinstalled the panel and the new panel has another activation code.

**What to do:** in the bot, move the license to the new panel: open the previous panel in “My panels” and click “Transport”.

**How to know it worked:** “Fetch license automatically” fetches the license in the new panel.

## “The license start time is not here yet…”

**Symptom:** the “License” page shows this message: “The license start time is not here yet. Click fetch automatically again and, if that does not fix it, message support.” When applying the license, the message “The license is not valid yet…” may also appear.

**Why it happens:** the panel compares the license start time with the time the license service signed, and the two do not match.

**What to do:** click “Fetch license automatically” again. If the message stays, message support.

**How to know it worked:** the message goes away.

## “This answer is not for a request this panel made since it last started…”

**Symptom:** you entered the manual request answer in the panel and this message appeared.

**Why it happens:** the panel restarted after making the request text, or the answer you entered is for an older request.

**What to do:** make a new request text and send it to the bot again. Enter the new answer.

**How to know it worked:** the panel accepts the answer and “Online check until” shows a new date.

## “The renewal code is not valid for this panel.”

**Symptom:** you entered the renewal code and this message appeared.

**Why it happens:** the code was copied incomplete, or it was issued for another panel.

**What to do:** copy the code again and in full, and make sure it was issued for this same panel.

**How to know it worked:** the panel accepts the code.

## “This is not part of the current plan.” or “You have reached the allowed limit of the current plan.”

**Symptom:** when creating or changing something in the panel, one of these two messages appears.

**Why it happens:** the thing you want to do is a paid feature, or it exceeds the current plan's limit. For example, the Free plan has one service.

**What to do:** see [Plans](../../plans/) and upgrade the plan if needed.

**How to know it worked:** after the upgrade, the same action completes without the message.

## Next step

If the problem is not solved, start with [Getting help](../#get-help).
