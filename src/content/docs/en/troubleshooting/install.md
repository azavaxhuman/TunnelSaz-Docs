---
title: Install and update
description: Errors from get.sh and install.sh, a download that stalls, a signature error, and a panel or node update that stays incomplete.
sidebar:
  order: 4
---

All TunnelSaz installers verify the release signature before installing, and if something is not right, they install nothing. Their messages are in English and start with `error:`. Any message with `nothing was installed` means the server is untouched, and after you fix the problem you can run the same command again.

## Online install (`get.sh`) gives an error

**Symptom:** the panel's online install command ends with `error: …; nothing was installed`.

**Why it happens and what to do:**

| Message you see | Meaning | What to do |
| --- | --- | --- |
| `run get.sh as root` | You ran the command as a normal user. | First run `sudo -i`, then run the command again. `sudo` in front of this one-line command does not work. |
| `curl is required (apt install curl)`, or the same for `tar`, `sha256sum` and `openssl` | One of the required programs is not on the server. | Run the command shown inside the parentheses, for example `apt install openssl`. For `sha256sum`, the message itself says `apt install coreutils`. |
| `TunnelSaz is published for amd64 and arm64 only` | The server's CPU is of another type. | Get a server with an `x86_64` or `aarch64` CPU. |
| `SHA256SUMS is not signed by the TunnelSaz release key` | The downloaded list does not have TunnelSaz's official signature. | Nothing was installed. Copy the command again from [Install the panel](../../install-panel/). If it happens again, use [Offline install](../../install-panel/#offline-install) and tell support. |
| `… does not match its signed SHA-256` | The package file arrived incomplete or changed. | Run the command again. The download starts from the beginning. |
| `… could not be downloaded (curl exit … after … tries, … bytes kept)` | The download did not move forward several times in a row. | See the [Download gets stuck](#download-gets-stuck) section. |
| `the release has no linux-amd64 panel bundle` | The release that was found has no bundle for this server type. | Try again in a few minutes. The release may not be fully up yet. |

**How to know it worked:** at the end of the output, the installer writes the panel address. See [Install the panel](../../install-panel/).

## Download gets stuck

**Symptom:** this line appears several times in the output of `get.sh`:

```text
The download of tunnelsaz-panel-….tar.gz stopped at … bytes (curl exit 28); resuming...
```

And it may end with `could not be downloaded`.

**Why it happens:** the server's connection to GitHub is slow or drops mid-way. This happens a lot on Iran servers. Whenever the speed stays below 16 kilobytes per second for 30 seconds, `get.sh` resumes the download from where it stopped. If nothing is added 5 times in a row, it stops.

**What to do:**

1. If the `resuming...` line appears but the `bytes` number grows each time, wait. The download is moving forward.
1. If it finishes and gives an error, run the command one more time. Remember that running it again starts the download from the beginning.
1. If the server cannot reach GitHub at all, follow [Offline install](../../install-panel/#offline-install): download the files on your own computer and send them to the server.

**How to know it worked:** a line like `Downloaded tunnelsaz-panel-….tar.gz: … in … s.` appears and the install continues.

## `install.sh` gives an error

**Symptom:** the panel install or update stops with one of these messages.

**Why it happens and what to do:**

| Message you see | Meaning | What to do |
| --- | --- | --- |
| `error: systemd is required but is not running on this server` | The server has no `systemd`. Cheap container servers are like this. | Install Ubuntu 22.04 or newer, or Debian 12 or newer, on a normal server (VPS). |
| `error: glibc … is too old; TunnelSaz needs … or newer (Ubuntu 22.04+, Debian 12+)` | The server's operating system is old. | Move the operating system to Ubuntu 22.04 or Debian 12 or newer. |
| `error: less than … MB free for …` | The server disk has no room. | Use `df -h /` to see how much room is left and delete large unused files. |
| `error: the bundle is damaged or incomplete; copy the archive to the server again and extract it anew` | The bundle you sent to the server by hand is incomplete. | Send the bundle again and extract it anew. |
| `error: port … for the … is in use; choose another one` | Another program has taken a port that the panel or node needs. | Use `sudo ss -ltnp` to see which program it is. Turn it off or give the installer another port. [Install the panel](../../install-panel/) has the port options. |
| `error: … is installed and … is older; pass --allow-downgrade to install it anyway` | You are trying to install an older version over a newer one. | If you are doing this on purpose, run `./install.sh --allow-downgrade`. Otherwise get the new bundle. |

**How to know it worked:** the installer runs to the end, and `sudo tunnelsaz-panel status` shows the word `active` on the `Panel:` line.

## The panel did not come up after the update

**Symptom:** during the update, `install.sh` writes:

```text
warning: the upgrade to … failed; going back to …
error: rolled back to … with the database as it was before the upgrade
```

**Why it happens:** the new version did not come up on this server. The installer brought back the previous version with the same database as before the update. So the panel works as before now and nothing was lost.

**What to do:** see the panel log and send the output to [Support](../#get-help):

```sh
sudo journalctl -u tunnelsaz-panel -n 100
```

Until you get an answer, keep using the previous version.

**How to know it worked:** `sudo tunnelsaz-panel status` shows the word `active` on the `Panel:` line and the same previous version, and the panel opens in the browser.

## Signature error in the panel's offline update

**Symptom:** `sudo tunnelsaz-panel update …` writes one of these:

```text
error: the signature of SHA256SUMS does not verify with the TunnelSaz release key
error: tunnelsaz-panel-….tar.gz is not the file that was signed
```

**Why it happens:** in the first, `SHA256SUMS` and `SHA256SUMS.sig` do not match each other, or one of them is from another release. In the second, the bundle does not match the signed list: either it was moved incompletely, or it is from another release.

**What to do:** get all three files again from one release — the bundle, `SHA256SUMS` and `SHA256SUMS.sig` — and send them together to `/root` on the server. Before sending, you can check them on your own computer with [Verify the signature](../../install-panel/#offline-install).

If the message `the update failed; install.sh said why above` appears, the main error is a few lines above. Find it with the [“`install.sh` gives an error”](#installsh-gives-an-error) table.

**How to know it worked:** the update runs to the end and `sudo tunnelsaz-panel status` shows the new version on the `Panel:` line.

## Node update rolled back or stayed incomplete

**Symptom:** on the server page, the “Node update” card shows one of these:

- “Version … did not come up and the node went back to … on its own.”
- “The update to … stayed incomplete. The node is working with ….”
- “To update, the node must be connected.”

**Why it happens:** the first message means the node ran the new version but it did not come up within 90 seconds, so it brought back the previous version on its own. The second message means the node could not put the new file in place of the old file, for example because the file that was sent changed in the meantime or the disk was full, so it changed nothing. In both cases the node works with the version shown and its connection to the panel is intact. The third message means the panel cannot reach this server right now.

**What to do:**

1. For the third message, first see [The server is “Unreachable”](../servers/#the-server-is-unreachable).
1. For the first two messages, see the node log on that same server:

   ```sh
   sudo tunnelsaz-node logs -n 100
   ```

1. Run the update once more. If it rolls back again, send the log output to support.

**How to know it worked:** the “Node update” card says “The node was updated to version …”.

## The node install command gives an error

The errors of the node install command, such as an invalid signature or the node file not being downloaded from GitHub, are in [Server and node](../servers/#the-node-install-command-gives-an-error).

## Next step

If the install finished but the panel does not open in the browser, see [Sign in to the panel](../login/).
