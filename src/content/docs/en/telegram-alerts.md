---
title: Panel Telegram alert
description: Connect your own alert bot to the panel and make sure with a test message that messages arrive.
---

The panel can send you news such as a panel sign-in or a service going down through your own Telegram bot. After this page, the bot is connected and has received a test message. The kind of news you can turn on depends on your [plan](../plans/).

## Setup

1. In Telegram, open [@BotFather](https://t.me/BotFather) and create a bot with the `/newbot` command. BotFather is Telegram's own official bot for creating bots. First it asks for a display name, then for a username that must end with `bot`.
2. Open your bot's chat and send `/start`.
3. In the panel, open “Configuration” and then “Telegram alert”.
4. Enter the “Bot token” and the “chat id”. The bot token is a long text like `123456789:AAH...` that BotFather sends after creating the bot. Keep it secret like a password, because anyone who has it can send messages on behalf of your bot. The chat id is your Telegram account number, and the bot uses it to know who to send the message to.
5. Turn on “Send alerts”.
6. In the “What to send” section, turn on the options you need.
7. Click “Save”.

## Check the result

Click “Test message” and look at Telegram. The message must come from the same bot you put in the panel.

If the message does not arrive, make sure you opened the bot's chat with `/start` and entered the “chat id” and token correctly. After every change, click “Save” and send the test message again.

## Server down messages

If “Server down” is on, the bot tells you when the panel cannot connect to one of the servers. The panel losing a server does not mean the tunnels are down, since tunnels work without the panel too.

A server counts as back after it answers for five minutes without a break. The message then says from what time to what time, in Iran time, the outage lasted, how many times the connection dropped, and whether the tunnels kept working. If the connection keeps dropping for more than half an hour, you get one message saying it is unstable.

## Next step

To make the panel account more secure, [Turn on two-step sign-in](../account/#turn-on-two-step-sign-in).
