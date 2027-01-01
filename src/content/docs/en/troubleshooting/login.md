---
title: Sign in to the panel
description: A panel that does not open in the browser, a password or sign-in code that is not accepted, and a panel that only allows viewing.
sidebar:
  order: 5
---

Run all commands on this page on the panel server, as the `root` user or with `sudo`.

## The panel page does not open at all

**Symptom:** the browser waits for a while and then gives an error such as `ERR_CONNECTION_TIMED_OUT` or `This site can't be reached`.

**Why it happens:**

1. The panel server's firewall, or the hosting company's firewall, has closed the panel's HTTPS port.
1. The panel is off.
1. You wrote the address or port wrong.

**What to do:**

1. See whether the panel is on and what its correct address is:

   ```sh
   sudo tunnelsaz-panel status
   ```

   The `Panel:` line must be `active`. The `URL:` lines show the panel's full address. Copy it in full.

1. If `Panel:` is anything other than `active`, see the panel log:

   ```sh
   sudo tunnelsaz-panel logs
   ```

1. See the panel port, and if ufw is on, make sure it is open:

   ```sh
   sudo tunnelsaz-panel port show
   sudo ufw status
   ```

   If the hosting company also has a firewall, open this same port there too.

**How to know it worked:** the “Sign in to TunnelSaz” page opens.

## The browser gives `404`

**Symptom:** the page opens but you only see `404` or `Not Found`.

**Why it happens:** the panel opens only under a hidden path, for example `https://IP_IR:PORT/PATH/`, where `PATH` is the “Hidden path”. It keeps this path hidden on purpose so that someone who only has the server's IP does not find the sign-in page. If you open the address without the path or with an old path, you get `404`.

**What to do:** see the full address on the panel server and open that:

```sh
sudo tunnelsaz-panel path show
```

**How to know it worked:** the “Sign in to TunnelSaz” page opens.

## The browser gives a security warning

**Symptom:** Chrome says `Your connection is not private` or another browser gives a similar warning.

**Why it happens:** the panel's default certificate is self-signed, meaning the panel made it itself and no company verified it. For your own panel this is fine.

**What to do:** follow the steps in [After install](../../install-panel/#after-install): compare the certificate fingerprint with the install output and then click `Advanced` and `Proceed`. If you have a domain and do not want to see this warning, give the panel a valid certificate for that domain. See [Settings](../../configuration/#change-the-panel-address-or-https).

**How to know it worked:** the sign-in page opens.

## “Incorrect username or password.”

**Symptom:** this message appears on the sign-in page.

**Why it happens:** you wrote the password or username wrong. If “Caps Lock is on.” appears under the password field, that is the reason.

**What to do:** if you forgot the password, set a new password on the panel server:

```sh
sudo tunnelsaz-panel admin reset-password
```

If you have several admins, also give the admin name with `--user NAME`. This command shows the admin names:

```sh
sudo tunnelsaz-panel admin list
```

**How to know it worked:** you sign in to the panel with the new password.

## “Too many failed attempts.”

**Symptom:** this message appears on the sign-in page: “Too many failed attempts. Try again in a few minutes.”

**Why it happens:** after several failed sign-ins, the panel closes sign-in for a while so nobody can try passwords one by one.

**What to do:** wait a few minutes and try again with the correct password. If you do not know the password, see the section above.

**How to know it worked:** after a few minutes the message does not appear and you sign in.

## The authenticator app code is not accepted

**Symptom:** after the username and password, “The code is wrong or already used. Enter the app's new code.” appears. Or the phone that had the authenticator app on it is lost.

**Why it happens:**

1. The phone's clock is wrong. The app code is made from the clock.
1. You entered the previous code again. Each code is accepted only once.
1. The phone is lost or the app was deleted.

**What to do:** first wait for the app's next code and enter it. Set the phone's clock to “Automatic”. If the phone is lost, turn off two-step sign-in for that admin on the panel server. Put the admin name in place of `USER`:

```sh
sudo tunnelsaz-panel second-factor off USER
```

After signing in, turn two-step sign-in back on with a new phone. See [Appearance and account](../../account/).

**How to know it worked:** you sign in with the username and password and, if you turned it on again, with the new code.

## “This server's clock is behind”

**Symptom:** “This server's clock is behind” appears at the top of the panel, and every change gives this message: “This server's clock is behind. Until you fix the clock, you can only view in the panel and cannot change anything.”

**Why it happens:** the panel server's clock is behind the real time. Usually because automatic clock sync (NTP) is off on the server.

**What to do:** turn on automatic clock sync on the panel server:

```sh
sudo timedatectl set-ntp true
```

If this command gives an NTP error, first run this and then the command above again:

```sh
sudo apt install systemd-timesyncd
```

**How to know it worked:** `timedatectl` writes `yes` next to `System clock synchronized:`. A few minutes later, refresh the panel page and the message goes away.

## Next step

If you signed in but the “License” page has a warning, see [License troubleshooting](../license/).
