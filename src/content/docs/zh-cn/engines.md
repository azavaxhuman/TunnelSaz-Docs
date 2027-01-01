---
title: 隧道类型与引擎选择
description: 了解正向和反向隧道，并根据服务协议和两台服务器之间的网络选择引擎。
---

本页帮助你为服务选择合适的隧道类型和引擎（engine）。创建隧道时，面板会问你三件事。服务协议决定你的应用使用 `TCP`、`UDP` 还是两者都用。隧道类型决定两台服务器之间连接的方向。引擎和传输方式（transport）则决定流量如何在两者之间传输。

:::tip[TCP 和 UDP 有什么区别？]
`TCP` 像挂号信：每一段都必须送达，丢失了会重发。网站、SSH 和大多数应用都使用 `TCP`。`UDP` 像直播：数据段接连发出，丢了一段，应用不会等它。在线游戏、语音通话和 DNS 通常使用 `UDP`。如果不确定自己的应用属于哪一种，请先从 `TCP` 开始。
:::

## 正向还是反向隧道？

| “隧道类型” | 谁发起连接？ | 控制端口在哪台服务器上？ |
| --- | --- | --- |
| “正向” | 源服务器连接到目的服务器。 | 目的服务器 |
| “反向” | 目的服务器连接到源服务器。 | 源服务器 |

两种情况下，用户都连接到**源服务器的入口端口**。流量从**目的服务器**到达**目标地址和目标端口**。区别只在于哪台服务器发起两台服务器之间的连接。在文档的固定示例中，如果国外服务器能连接伊朗服务器，而反过来不行，请选择“反向”。

:::tip[一个生活中的例子]
“正向”隧道就像伊朗服务器给国外服务器打电话并保持通话。“反向”隧道则相反：国外服务器给伊朗服务器打电话。这适用于伊朗无法呼叫国外服务器的情况，例如从伊朗到那台服务器的线路被封锁，但国外服务器可以呼叫伊朗。两种情况下，通话接通后，用户发给伊朗服务器的所有数据都会沿这条线路送往国外服务器。如果不确定哪个方向是通的，请两个都试，或者使用[隧道查找](../tunnel-finder/)。
:::

![“创建隧道”页面中的“隧道类型”步骤，以及正向和反向线路的预览](../../../assets/shots/zh-cn/engines.png)

## 从哪个引擎开始？

1. 确定应用的协议。对于网站或 SSH，通常 `TCP` 就够。如果应用还需要 `UDP`，请从一开始就在表单中选择合适的选项。
1. 看哪台服务器能向另一台服务器的控制端口发起连接。选择这个方向。
1. 从面板为此组合显示的可用选项中，选择一个引擎和传输方式。当有多个合适选项时，用[隧道查找](../tunnel-finder/)在这两台服务器上测试它们。

服务协议可以不同于控制端口的协议。例如在 [Hysteria 2](../engine-guides/hysteria/) 中，控制端口是 `UDP`，而服务本身可以是 `TCP`。请按每个端口的作用检查其连通性。

如果你的应用同时需要 TCP 和 UDP，请检查**同一种传输方式**是否同时支持两者。例如 [Backhaul](../engine-guides/backhaul/) 使用 `tcp` 方式来承载这两种协议。[Phantun](../engine-guides/phantun/) 只承载一个 UDP 端口。如果两台服务器的架构不同，传输方式必须与两者的架构都兼容。架构是指服务器的处理器类型：大多数服务器是 `amd64`，有些是 `arm64`。在每台服务器上运行 `uname -m` 即可查看：`x86_64` 表示 `amd64`，`aarch64` 表示 `arm64`。

## 引擎指南

| 如果你想要 | 指南 |
| --- | --- |
| 两台服务器之间的反向隧道 | [Rathole](../engine-guides/rathole/)、[Rathole Plus](../engine-guides/rathole-plus/)、[Backhaul](../engine-guides/backhaul/)、[Frp](../engine-guides/frp/) |
| 在正向和反向隧道之间选择 | [Shift Tunnel 与 Shift Tunnel Reverse](../engine-guides/shift-tunnel/)、[GOST 与 GOST Reverse](../engine-guides/gost/)、[Xray 与 Xray Reverse](../engine-guides/xray/) |
| 使用 WebSocket、TLS 等方式的正向隧道 | [Chisel](../engine-guides/chisel/)、[Wstunnel](../engine-guides/wstunnel/)、[WatTunnel](../engine-guides/wattunnel/)、[WaterWall](../engine-guides/waterwall/) |
| 控制端口为 `UDP` 的正向隧道 | [Hysteria 2](../engine-guides/hysteria/)、[WireGuard](../engine-guides/wireguard/)、[AmneziaWG](../engine-guides/amneziawg/) |
| 经 DNS 承载一个 `TCP` 端口 | [DNSTT](../engine-guides/dnstt/)、[MasterDnsVPN](../engine-guides/masterdnsvpn/)、[Slipstream](../engine-guides/slipstream/) |
| 取决于两台服务器的网络和配置的方式 | [PingTunnel](../engine-guides/pingtunnel/)、[Phantun](../engine-guides/phantun/)、[Paqet 与 Paqet Plus](../engine-guides/paqet/)、[IPX](../engine-guides/ipx/)、[Kernel Link](../engine-guides/kernel-link/)、[Kernel Forward](../engine-guides/kernel-forward/) |

在“隧道引擎”步骤中，TunnelSaz 自有引擎和付费引擎位于顶部的“特色引擎”部分，免费引擎在其下方。选好引擎后，在“连接”步骤中选择传输方式。

如果只想把一个端口从一台服务器转发到目标地址和目标端口，请查看[端口转发](../port-forward/)。

## 传输方式名称通俗解释

不需要全部了解。面板对每种组合只显示兼容的方式，[隧道查找](../tunnel-finder/)也会帮你测试。下表只说明每个名称大致是什么意思。

| 名称 | 含义 |
| --- | --- |
| `tcp` | 两台服务器之间的简单连接。速度快，适合入门和测试。在大多数引擎中它本身不加密数据，但 IPX 和 WaterWall 等引擎会在其上加密。每个引擎的指南会说明。 |
| `tls` | 与 `https` 网站相同的锁。它会加密数据，使途中无法读取。 |
| `tcpmux`、`wsmux` 和 `wssmux` | 与 `tcp`、`ws` 和 `wss` 相同，区别是把多个用户连接复用到一条共享连接上。 |
| `mtls` 和 `mwss` | 与 `tls` 和 `wss` 相同，但把多个连接复用到一条共享连接上。 |
| `phts` | 把流量放在多个基于 `tls` 的短 HTTP 请求中发送。 |
| `ws` 和 `wss` | WebSocket，网站用于实时消息的方式。流量看起来像网站的流量。`wss` 就是 `ws` 加上 `tls` 锁。 |
| `grpc`、`h2` 和 `xhttp` | 让流量看起来像当今网站的普通请求。 |
| `quic`、`kcp` 和 `udp` | 基于 UDP 工作。在丢包严重的线路上，有时比 `tcp` 更快。 |
| `h3` 和 `wts` | 基于运行在 UDP 上的 HTTP/3，因此控制端口必须能通过 UDP 访问。`wts` 指 WebTransport。 |
| `salamander` | Hysteria 中的一种方式，会打乱 `quic` 数据包，使其不像普通 QUIC。 |
| `faketcp` | 把 UDP 数据包伪装成 TCP，适用于限速或封锁 UDP 的网络。不加密。 |
| `nat` | 使用 Linux 自带的 `nftables` 直接把端口转发到另一台服务器。不加密。 |
| `noise` | 两台服务器之间的轻量加密，无需证书。 |
| `reality` | Xray 的一种方式，让连接看起来像访问另一个知名网站，且不需要证书。 |
| `https` | 用于 Shift Tunnel：从外部看像浏览器访问网站的连接，所有端口都经过它。 |
| `icmp` | 把流量放在 `ping` 命令发送的那种数据包里传输。 |
| `doh`、`dot` 和 DNS 引擎 | 把流量放在 DNS 查询中传输，也就是把网站名称转换为 IP 的系统。速度慢，但有时是唯一能通的路。 |
| `gre`、`ipip`、`sit` 和 `ip6ip6` | 在 Kernel Link 中，由 Linux 自己创建隧道，无需单独程序。轻量且快速，但不加密。IPX 也有 `gre` 和 `ipip` 方式，但那里由 IPX 自己加密数据。 |
| `gre-udp` 和 `ipip-udp` | 与 `gre` 和 `ipip` 相同，但封装在 UDP 数据包中。两台服务器都必须有 IPv4。 |

## 如何测试你的选择？

1. 先用面板的推荐值创建一个测试服务。
1. 从用户一侧用该应用发出真实请求。例如服务是 UDP 的，就用 UDP 应用测试。
1. 如果流量能通过，但速度或稳定性不理想，请在同一对服务器和同一服务上比较两种方式。为了定位问题，可以使用[速度与稳定性测量](../performance/)和[连接故障排查](../troubleshooting/)。

## 面板中的“协议”页面

“协议”菜单列出本面板的所有引擎，与面板包中的一致。当你想知道某个引擎是否在你的套餐中、有哪些传输方式时，这里比“创建隧道”表单更快。每个引擎会显示：

- **“套餐”：** “Free”、Pro 或 Plus。“部分设置需 Pro”表示引擎本身免费，但部分选项收费。
- **“版本”：** 随面板附带的引擎程序版本。“面板内置”表示引擎没有单独的程序，由节点和服务器内核完成工作。
- **“传输方式”：** 该引擎的传输方式。每个名称的含义见[上表](#传输方式名称通俗解释)。
- **“支持的流量”：** TCP、UDP、“原始数据包”（不建立连接而直接搬运网络数据包的引擎）、“经 DNS 传输”，以及是否支持 IPv6。黄色标签“未加密”表示该引擎不加密两台服务器之间的流量。
- **“许可证”：** 引擎本身的开源许可证，例如 `MIT` 或 `Apache-2.0`。

## 为什么表单中的某个选项不可用？

连接方向、服务协议、服务器架构和许可证决定哪些选项可用。如果某个引擎或传输方式不可用，请阅读旁边的说明。例如，有些方式只在 `amd64` 上可用，有些只承载服务的一个端口。

## 下一步

与其猜测，不如在你自己的两台服务器上测试引擎：[隧道查找](../tunnel-finder/)。
