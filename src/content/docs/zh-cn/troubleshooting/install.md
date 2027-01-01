---
title: 安装与更新
description: get.sh 和 install.sh 的错误、卡住的下载、签名错误，以及更新后未能完成的面板或节点。
sidebar:
  order: 4
---

所有 TunnelSaz 安装程序在安装前都会验证发布签名，如有任何不对，就不会安装任何东西。它们的提示是英文，并以 `error:` 开头。带有 `nothing was installed` 的提示表示服务器未被改动，解决问题后可以再次运行同一命令。

## 在线安装（`get.sh`）报错

**现象：** 面板的在线安装命令以 `error: …; nothing was installed` 结束。

**原因与处理：**

| 看到的提示 | 含义 | 处理 |
| --- | --- | --- |
| `run get.sh as root` | 你用普通用户运行了命令。 | 先运行 `sudo -i`，然后再运行命令。`sudo` 不能加在这条单行命令前面使用。 |
| `curl is required (apt install curl)`，或 `tar`、`sha256sum`、`openssl` 的同类提示 | 服务器上缺少某个必需的程序。 | 运行括号中的命令，例如 `apt install openssl`。对于 `sha256sum`，提示本身会给出 `apt install coreutils`。 |
| `TunnelSaz is published for amd64 and arm64 only` | 服务器的处理器是其他类型。 | 换一台处理器为 `x86_64` 或 `aarch64` 的服务器。 |
| `SHA256SUMS is not signed by the TunnelSaz release key` | 下载的清单没有 TunnelSaz 的官方签名。 | 没有安装任何内容。请从[安装面板](../../install-panel/)重新复制命令。如果再次出现，请使用[离线安装](../../install-panel/#离线安装)并向支持团队说明情况。 |
| `… does not match its signed SHA-256` | 收到的包文件不完整或被改动。 | 再次运行命令。下载会从头开始。 |
| `… could not be downloaded (curl exit … after … tries, … bytes kept)` | 下载连续多次没有进展。 | 查看[下载卡住](#下载卡住)部分。 |
| `the release has no linux-amd64 panel bundle` | 找到的发布版本没有这种服务器类型的包。 | 几分钟后重试。可能发布版本还没有完全上线。 |

**如何确认已解决：** 输出最后，安装程序会写出面板地址。见[安装面板](../../install-panel/)。

## 下载卡住

**现象：** `get.sh` 的输出中多次出现这一行：

```text
The download of tunnelsaz-panel-….tar.gz stopped at … bytes (curl exit 28); resuming...
```

最后也可能以 `could not be downloaded` 结束。

**原因：** 服务器到 GitHub 的连接慢，或中途断开。在伊朗服务器上很常见。只要速度连续 30 秒低于 16 KB/s，`get.sh` 就会从断开处继续下载。如果连续 5 次没有新增数据，就会停止。

**处理：**

1. 如果出现 `resuming...` 行，但 `bytes` 数字每次都在增加，请等待。下载仍在继续。
1. 如果最终结束并报错，请再运行一次命令。注意重新运行会从头开始下载。
1. 如果服务器完全无法访问 GitHub，请按[离线安装](../../install-panel/#离线安装)操作：在自己的电脑上下载文件并发送到服务器。

**如何确认已解决：** 出现类似 `Downloaded tunnelsaz-panel-….tar.gz: … in … s.` 的行，并且安装继续进行。

## `install.sh` 报错

**现象：** 安装或更新面板时，出现以下某条提示后停止。

**原因与处理：**

| 看到的提示 | 含义 | 处理 |
| --- | --- | --- |
| `error: systemd is required but is not running on this server` | 服务器没有 `systemd`。便宜的 container 服务器就是如此。 | 在普通服务器（VPS）上安装 Ubuntu 22.04 或更新版本，或 Debian 12 或更新版本。 |
| `error: glibc … is too old; TunnelSaz needs … or newer (Ubuntu 22.04+, Debian 12+)` | 服务器的操作系统太旧。 | 将操作系统升级到 Ubuntu 22.04 或 Debian 12 或更新版本。 |
| `error: less than … MB free for …` | 服务器磁盘空间不足。 | 用 `df -h /` 查看剩余空间，并删除无用的大文件。 |
| `error: the bundle is damaged or incomplete; copy the archive to the server again and extract it anew` | 你手动发送到服务器的包不完整。 | 重新发送包并重新解压。 |
| `error: port … for the … is in use; choose another one` | 其他程序占用了面板或节点需要的端口。 | 用 `sudo ss -ltnp` 查看是哪个程序。停止它，或给安装程序指定其他端口。[安装面板](../../install-panel/)中有端口选项。 |
| `error: … is installed and … is older; pass --allow-downgrade to install it anyway` | 你想在较新版本上安装较旧版本。 | 如果确实要这样做，请运行 `./install.sh --allow-downgrade`。否则请获取新包。 |

**如何确认已解决：** 安装程序运行到最后，并且 `sudo tunnelsaz-panel status` 的 `Panel:` 行显示 `active`。

## 更新后面板未能启动

**现象：** 更新时 `install.sh` 输出以下内容：

```text
warning: the upgrade to … failed; going back to …
error: rolled back to … with the database as it was before the upgrade
```

**原因：** 新版本在这台服务器上未能启动。安装程序恢复了之前的版本，数据库也是更新前的状态。因此面板现在和以前一样正常工作，没有丢失任何东西。

**处理：** 查看面板日志，并把输出发给[支持团队](../#获取帮助)：

```sh
sudo journalctl -u tunnelsaz-panel -n 100
```

在收到回复前，请继续使用之前的版本。

**如何确认已解决：** `sudo tunnelsaz-panel status` 的 `Panel:` 行显示 `active` 和原来的版本，并且面板能在浏览器中打开。

## 离线更新面板时的签名错误

**现象：** `sudo tunnelsaz-panel update …` 输出以下之一：

```text
error: the signature of SHA256SUMS does not verify with the TunnelSaz release key
error: tunnelsaz-panel-….tar.gz is not the file that was signed
```

**原因：** 第一种情况下，`SHA256SUMS` 或 `SHA256SUMS.sig` 不匹配，或其中一个来自其他发布版本。第二种情况下，包与已签名的清单不匹配：可能传输不完整，或来自其他发布版本。

**处理：** 从同一个发布版本重新获取三个文件（包、`SHA256SUMS` 和 `SHA256SUMS.sig`），一起发送到服务器的 `/root`。发送前可以在自己的电脑上用[验证签名](../../install-panel/#离线安装)检查它们。

如果出现 `the update failed; install.sh said why above`，真正的错误在往上几行。请用[“`install.sh` 报错”](#installsh-报错)的表格查找。

**如何确认已解决：** 更新运行到最后，并且 `sudo tunnelsaz-panel status` 的 `Panel:` 行显示新版本。

## 节点更新回退或未完成

**现象：** 服务器页面的“节点更新”卡片中出现以下之一：

- “版本 … 未能启动，节点已自动回退到 …。”
- “更新到 … 未完成。节点正在使用 … 运行。”
- “节点必须已连接才能更新。”

**原因：** 第一条提示表示节点运行了新版本，但 90 秒内未能启动，因此自动恢复了之前的版本。第二条提示表示节点无法用新文件替换旧文件，例如发送的文件在这期间被改动，或磁盘空间不足，因此没有改动任何内容。两种情况中节点都按提示的版本运行，与面板的连接仍然正常。第三条提示表示面板当前无法访问这台服务器。

**处理：**

1. 对于第三条提示，请先查看[服务器“无法访问”](../servers/#服务器无法访问)。
1. 对于前两条提示，请在服务器上查看节点日志：

   ```sh
   sudo tunnelsaz-node logs -n 100
   ```

1. 再次点击更新。如果仍然回退，请把日志输出发给支持团队。

**如何确认已解决：** “节点更新”卡片显示“节点已更新到版本 …”。

## 节点安装命令报错

节点安装命令的错误（例如签名无效或无法从 GitHub 下载节点文件）见[服务器与节点](../servers/#节点安装命令报错)。

## 下一步

如果安装完成但面板在浏览器中打不开，请查看[登录面板](../login/)。
