---
title: Network and access settings
description: Set the panel's address, port and certificate, and know which server each connection starts from.
---

This page says how to change the panel's port, path and HTTPS certificate, and where each connection between servers starts from. In the guide's standard example, the panel server is the Iran server.

## Change the panel address or HTTPS

Sign in with the owner account. If you change the port, the new port on the panel server must be free and reachable by your browser.

1. Open “Configuration”.
1. Go to the “Panel settings” tab.
1. Click “Change panel settings”.
1. Change the option you want to change. The table below says what each option needs.
1. Click “Review the change”.
1. See the preview address. If it changed, click “Copy address” and keep it.
1. Click “Apply and restart the panel”.

| Option | What do you enter? |
| --- | --- |
| “Hidden path” | The last part of the panel address. With “Random path”, the panel creates a path itself. |
| “Panel port” | The port the browser uses to connect to the panel. |
| “HTTPS certificate” | “The panel's own certificate” or “My own certificate files”. In the second case, write the full path of the certificate file and the private key file on the panel server itself. |

:::tip[What pieces is the panel address made of?]
The panel address has this form: `https://IP_IR:PORT/PATH/`. `IP_IR` is the Iran server's address, `PORT` is the “Panel port” and `PATH` is the “Hidden path”. If the panel port is `8443` and the hidden path is `my-secret-path`, the address becomes `https://IP_IR:8443/my-secret-path/`, in which `IP_IR` is your own Iran server's IP. Without a hidden path, the panel shows `404` instead of the sign-in page, like a house whose front door only the owner knows.

The HTTPS certificate is also the panel's ID card. With it, the browser makes sure it is talking to the panel itself and that nobody in between reads the conversation.
:::

### Panel HTTPS

If you choose “The panel's own certificate”, the panel creates a self-signed certificate. When the browser gives a certificate warning, before signing in, check the certificate fingerprint through a way you trust.

If you use your own certificate, “Certificate file path” must point to the full certificate chain file on the server. In “Private key file path”, write only the file path. See the current certificate status on the panel server like this:

```sh
sudo tunnelsaz-panel tls show
```

### Check the result

After the panel comes up, open the new address in the browser and sign in. Tunnels run on the nodes and keep working during the panel restart.

If the new address does not open, check the port and the path at the end of the address. If the panel does not come up with the new settings, the previous settings come back. See the current status and address on the server like this:

```sh
sudo tunnelsaz-panel status
sudo tunnelsaz-panel path show
```

## Connections and ports

| Connection | From where to where? | Which port to check? |
| --- | --- | --- |
| Opening the panel | Browser to the panel server | Panel HTTPS port |
| Managing a server | Panel server to each server's node | “Node port”, default `28443/tcp` |
| Establishing a tunnel | In a direct tunnel, source server to destination server. In a reverse tunnel, destination server to source server. | The control port and its protocol |
| A user reaching a service | User to source server, then destination server to target address | Input port and target port |

If the panel cannot reach one of the servers, check the “Node port” from the panel server. If a user cannot reach a service, test from the user's side. [Fix connection errors](../troubleshooting/) explains both cases.

## Other sections of Configuration

- In “Telegram alert”, you can send the panel's messages to your own bot. See [Telegram alert](../telegram-alerts/).
- “Updates, backups and time” shows the panel version information and backup settings. See [Backup and update](../maintenance/).
- To create a colleague account and change permissions, see [Panel admin management](../panel-admins/).
- In “Time zone and calendar”, on the “Updates, backups and time” tab, choose the time zone and the calendar (Jalali or Gregorian) that the panel uses for every date. The start of each day and month in the statistics and the periodic reset of usage follow it too. With “Automatic”, the Persian panel uses the Jalali calendar and the other languages the Gregorian one.

## Next step

Set the panel appearance and your own password in [Appearance and account](../account/).
