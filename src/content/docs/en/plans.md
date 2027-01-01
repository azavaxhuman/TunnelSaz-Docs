---
title: Plans and purchase
description: Compare the Free, Pro and Plus plans and buy, renew or upgrade the subscription in the bot.
---

This page compares the plans and says how to buy, renew or upgrade the subscription. After reading it, you can choose the right plan and pay for it.

TunnelSaz has three plans: Free, Pro and Plus. The paid plans are monthly (30 days) and are bought from the Telegram bot [@Tunnelsazbot](https://t.me/Tunnelsazbot). When this guide was written, Pro is 3 dollars a month and Plus is 6 dollars a month. The bot itself gives the current price and also calculates the exact amount of each order.

## Plan comparison

| | Free | Pro | Plus |
| --- | --- | --- | --- |
| Servers, including the server the panel runs on | 2 | 10 | 30 |
| Services | 1 | 5 | Unlimited |
| Tunnels per service | 2 | 5 | Unlimited |
| Ports per service | 1 | 50 | Unlimited |
| Tunnels keep working without the panel | Yes | Until the end of the online check | Until the end of the online check |
| Traffic chart and live status of services | Yes | Yes | Yes |
| Test your own configs from any server | Yes | Yes | Yes |
| Load balancing across tunnels | No | Yes | Yes |
| Automatic backup route | No | Yes | Yes |
| Tunnel test and health check with a real config | No | Yes | Yes |
| Pro-only engines | No | Yes | Yes |
| Tunnel Finder | 3 times in the panel's whole life | Unlimited | Unlimited |
| Traffic analysis per Tunnel Finder test | First run only | Yes | Yes |
| Scheduled Tunnel Finder and long test | No | Yes | Yes |
| Tunnel chain | No | Up to 5 servers | Up to 5 servers |
| Data cap for services and tunnels | No | Yes | Yes |
| SOCKS5 gateway | No | Yes | Yes |
| Alerts and backup in your own bot | Sign-in alert only | Yes | Yes |
| Real user IP | No | No | Yes |
| Additional admin | No | No | Yes |
| Free license transfers in 30 days | 1 | 10 | 30 |

:::tip[A few table rows in plain words]
- **Tunnel chain:** instead of one tunnel, traffic goes through several servers in a row, for example the Iran server, then a middle server and then the foreign server ([Tunnel chain](../chain/)).
- **Real user IP:** usually the app on the foreign server does not see the users' own IPs and sees them all with one IP, the Iran server's IP, or if the target address is `127.0.0.1`, that same `127.0.0.1`. With this feature, in engines such as Backhaul and Frp, each user's own IP reaches the app too. The app must understand PROXY protocol, meaning the method that sends this IP next to the data.
- **Additional admin:** your colleague signs in to the panel with their own account and does not need to know your password.
:::

The Pro and Plus special engines are these: Shift Tunnel and Xray (both Direct and Reverse), Hysteria 2, Chisel, WireGuard, AmneziaWG, IPX, WaterWall, WatTunnel, Paqet Plus, MasterDnsVPN, Slipstream and Rathole Plus. The other engines are in the Free plan too.

Free plan tunnels keep working without the panel and without the license service. Paid tunnels need [Online check](../license/#online-check).

![The “Upgrade plan” page with the three plans and their limits](../../../assets/shots/en/plans.png)

## Buy from the panel

In the panel, go to “Upgrade plan” and click “Upgrade to Pro” or “Upgrade to Plus”. The bot opens and recognizes your panel. If the panel is not registered in the bot yet, the bot registers it first.

## Buy in the bot

1. In the bot, click “Buy subscription”.
1. Choose the panel the subscription is for.
1. Choose the plan. The bot creates an order with a code, plan, duration and amount.
1. [Pay](#payment-methods).

After the payment is confirmed, the panel fetches the new license itself within a few minutes and you do not need to enter anything. To make it faster, on the panel's “License” page click “Fetch license automatically”.

- **Renewal:** buying the same plan for a panel that has it adds 30 days to the end of the current period.
- **Upgrade from Pro to Plus:** it becomes active at once and the end date does not change. You pay only the difference for the remaining days.
- **Lower plan:** until the current period ends, you cannot buy a lower plan.

## Payment methods

### Automatic on-chain payment

For networks where the bot shows the “Automatic payment” button, such as USDT on TRC20 or BEP20, TRX and BNB:

1. Click the button of that network. The bot gives an exact amount and an address, and has a copy button for both. The last digits of the amount are specific to this order and the payment is recognized by them.
1. Send **exactly that amount** on **that same network** to that address. A lower or higher amount is not confirmed automatically. The TRX and BNB amount is calculated at the price of that moment and is valid for 30 minutes. If the time is up and you have not paid yet, do not send that amount and click the button again.
1. The bot usually finds the payment by itself within a few minutes. If the bot asked for the hash after you chose the network, or there is no news 10 minutes after paying, send the transaction hash or its link on the explorer to the bot.

:::tip[What do network and transaction hash mean?]
One cryptocurrency can move on several separate networks, like a product that arrives both by train and by plane. USDT is on the TRON network (named TRC20) and also on BNB Smart Chain (named BEP20). In your wallet when sending, choose the same network whose button you clicked in the bot. Money that goes on another network does not reach this order. The transaction hash is also the payment tracking number, like a bank tracking code. The wallet shows it after sending, and the explorer is a site that shows the payment details with this number.
:::

The bot checks the payment on the network itself and sends the result right there. Network confirmation usually takes a few minutes. If you sent the hash and want to see the status, send the same hash again. A payment that is not confirmed automatically goes to support review.

### Payment with a receipt

If you pay with a network that has no automatic button, send the amount to one of the addresses the bot shows and send the receipt image in the bot. If you have the transaction hash, write it in the image caption. The payment is confirmed after support review.

### Wallet

“Wallet” shows the balance, automatic renewal status and the latest transactions.

- **Top up wallet:** choose one of the ready amounts or “Custom amount” and pay as above.
- **Pay from wallet:** when buying, if the balance is enough, click “Pay from wallet”. The license becomes active at once.
- **Automatic renewal:** one day before the end of each Pro or Plus license, if the balance is enough, the same plan for the same panel is renewed from the wallet. If the balance is low, the bot tells you. If you top up within 3 days after the end, it renews then, and the new period starts at that moment.

The wallet balance cannot be withdrawn and is spent only in this bot. The cost of extra license transfers is also deducted from the wallet.

## Before the subscription ends

A few days before the end, the bot tells you, and the “License” page shows which services remain after the end. From the moment of the end, the panel and servers work with the Free plan limits, and only the services you put in the list above remain. With renewal, everything comes back.

## Important notes

- Paid money, an amount sent to the wrong network or address, and price changes are all in [Terms of use](../terms/).
- If sales of a plan are temporarily closed, the bot says so.
- For any question or payment problem, click “Support” in the bot. The support answer comes in that same bot.

## Next step

If you do not have a Free license yet, [get it from the bot](../license/#get-a-free-license).
