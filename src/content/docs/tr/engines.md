---
title: Tünel türleri ve motor seçimi
description: Doğrudan ve ters tüneli tanıyın ve hizmet protokolü ile iki sunucu arasındaki ağa göre motor seçin.
---

Bu sayfa, hizmetiniz için doğru tünel türünü ve motoru (engine) seçmenize yardımcı olur. Bir tünel oluşturduğunuzda panel size üç şey sorar. Hizmet protokolü, uygulamanızın `TCP`, `UDP` ya da ikisini birden kullanıp kullanmadığını belirler. Tünel türü, iki sunucu arasındaki bağlantının yönünü belirler. Motor ve taşıma yöntemi (transport) da trafiğin bu ikisi arasında nasıl taşınacağını belirler.

:::tip[TCP ile UDP arasındaki fark nedir?]
`TCP` özel kargo gibidir: her parça yerine ulaşmalıdır ve kaybolursa yeniden gönderilir. Web siteleri, SSH ve çoğu uygulama `TCP` kullanır. `UDP` canlı yayın gibidir: parçalar arka arkaya gider ve biri geride kalırsa uygulama onu beklemez. Çevrimiçi oyunlar, sesli görüşmeler ve DNS genellikle `UDP` kullanır. Uygulamanızın hangisi olduğunu bilmiyorsanız `TCP` ile başlayın.
:::

## Doğrudan tünel mi, ters tünel mi?

| “Tünel türü” | Bağlantıyı kim başlatır? | Kontrol portu hangi sunucudadır? |
| --- | --- | --- |
| “Doğrudan” | Kaynak sunucu varış sunucusuna bağlanır. | Varış sunucusu |
| “Ters” | Varış sunucusu kaynak sunucuya bağlanır. | Kaynak sunucu |

Her iki durumda da kullanıcı **kaynak sunucunun giriş portuna** bağlanır. Trafik **varış sunucusundan** **hedef adrese ve hedef porta** ulaşır. Tek fark, iki sunucu arasındaki bağlantıyı hangi sunucunun başlattığıdır. Kılavuzun sabit örneğinde, yurt dışı sunucusu İran sunucusuna bağlanabiliyor ama tersi mümkün değilse “Ters” seçeneğini seçin.

:::tip[Günlük hayattan bir örnek]
“Doğrudan” tünel, İran sunucusunun yurt dışı sunucusunu arayıp hattı açık tutması gibidir. “Ters” tünel bunun tersidir: yurt dışı sunucusu İran sunucusunu arar. Bu, İran’dan yurt dışı sunucusuna arama ulaşmadığında işe yarar; örneğin İran’dan o sunucuya giden yol kapalıysa ama yurt dışı sunucusu İran’ı arayabiliyorsa. Her iki durumda da hat bağlandığında kullanıcıların İran sunucusuna verdiği her şey aynı hattan yurt dışı sunucusuna gider. Hangi yönün açık olduğunu bilmiyorsanız ikisini de deneyin ya da [Tünel Bulucu](../tunnel-finder/) aracını çalıştırın.
:::

![“Tünel oluştur” sayfası, “Tünel türü” adımı ve doğrudan ile ters rota önizlemesiyle](../../../assets/shots/tr/engines.png)

## Hangi motorla başlamalı?

1. Uygulamanın protokolünü belirleyin. Bir web sitesi ya da SSH için genellikle `TCP` yeterlidir. Uygulama `UDP` de gerektiriyorsa en baştan formda uygun seçeneği seçin.
1. Hangi sunucunun diğerinin kontrol portuna bağlantı başlatabildiğine bakın. Aynı yönü seçin.
1. Panelin bu birleşim için etkin gösterdiği seçeneklerden bir motor ve taşıma yöntemi seçin. Birden çok seçenek uygunsa [Tünel Bulucu](../tunnel-finder/) ile onları aynı iki sunucuda deneyin.

Hizmet protokolü, kontrol portunun protokolünden farklı olabilir. Örneğin [Hysteria 2](../engine-guides/hysteria/) motorunda kontrol portu `UDP` iken hizmetin kendisi `TCP` olabilir. Her porta, taşıdığı göreve göre erişimi kontrol edin.

Uygulamanız hem TCP hem de UDP istiyorsa ikisinin de desteğini **aynı taşıma yönteminde** kontrol edin. Örneğin [Backhaul](../engine-guides/backhaul/) iki protokolü de taşımak için `tcp` yöntemini kullanır. [Phantun](../engine-guides/phantun/) yalnızca tek bir UDP portu taşır. İki sunucu farklı mimarilere sahipse taşıma yöntemi her ikisinin mimarisiyle de uyumlu olmalıdır. Mimari, sunucunun işlemci türüdür: çoğu sunucu `amd64`, bazıları `arm64`tür. `uname -m` komutu her sunucuda bunu gösterir: `x86_64` yani `amd64` ve `aarch64` yani `arm64`.

## Motor rehberi

| Arıyorsanız | Rehberler |
| --- | --- |
| İki sunucu arasında ters tünel | [Rathole](../engine-guides/rathole/), [Rathole Plus](../engine-guides/rathole-plus/), [Backhaul](../engine-guides/backhaul/), [Frp](../engine-guides/frp/) |
| Doğrudan tünel ile ters tünel arasında seçim | [Shift Tunnel ve Shift Tunnel Reverse](../engine-guides/shift-tunnel/), [GOST ve GOST Reverse](../engine-guides/gost/), [Xray ve Xray Reverse](../engine-guides/xray/) |
| WebSocket, TLS ya da başka seçeneklerle doğrudan tünel | [Chisel](../engine-guides/chisel/), [Wstunnel](../engine-guides/wstunnel/), [WatTunnel](../engine-guides/wattunnel/), [WaterWall](../engine-guides/waterwall/) |
| `UDP` kontrol portlu doğrudan tünel | [Hysteria 2](../engine-guides/hysteria/), [WireGuard](../engine-guides/wireguard/), [AmneziaWG](../engine-guides/amneziawg/) |
| DNS üzerinden tek bir `TCP` portu taşıma | [DNSTT](../engine-guides/dnstt/), [MasterDnsVPN](../engine-guides/masterdnsvpn/), [Slipstream](../engine-guides/slipstream/) |
| İki sunucunun ağına ve ayarlarına bağlı yöntemler | [PingTunnel](../engine-guides/pingtunnel/), [Phantun](../engine-guides/phantun/), [Paqet ve Paqet Plus](../engine-guides/paqet/), [IPX](../engine-guides/ipx/), [Kernel Link](../engine-guides/kernel-link/), [Kernel Forward](../engine-guides/kernel-forward/) |

“Tünel motoru” adımında TunnelSaz’ın kendi motorları ve ücretli motorlar üstteki “Özel motorlar” bölümünde, ücretsiz motorlar onun altındadır. Taşıma yöntemini motordan sonra, “Bağlan” adımında seçersiniz.

Yalnızca bir portu bir sunucudan hedef adrese ve hedef porta göndermek istiyorsanız [port yönlendirme](../port-forward/) bölümüne bakın.

## Taşıma yöntemi adları sade bir dille

Hepsini bilmeniz gerekmez. Panel her birleşim için yalnızca ona uyan yöntemleri etkin gösterir ve [Tünel Bulucu](../tunnel-finder/) da onları sizin için dener. Bu tablo yalnızca her adın yaklaşık olarak ne anlama geldiğini söyler.

| Ad | Ne anlama gelir? |
| --- | --- |
| `tcp` | İki sunucu arasında basit bağlantı. Hızlıdır ve başlamak ile denemek için iyidir. Çoğu motorda veriyi kendisi şifrelemez, ama IPX ve WaterWall gibi bazı motorlar onun üzerine şifreleme uygular. Her motorun rehberi bunu söyler. |
| `tls` | `https` sitelerinin sahip olduğu aynı kilit. Veriyi arada okunmasın diye şifreler. |
| `tcpmux` ve `wsmux` ve `wssmux` | Aynı `tcp`, `ws` ve `wss`, ama birden çok kullanıcı bağlantısını tek bir ortak bağlantı üzerinden taşırlar. |
| `mtls` ve `mwss` | Birden çok bağlantıyı tek bir ortak bağlantı üzerinden taşıyan `tls` ve `wss`. |
| `phts` | Trafiği `tls` üzerinde birkaç kısa HTTP isteğinde gönderir. |
| `ws` ve `wss` | WebSocket, sitelerin canlı mesaj için kullandığı yöntem. Trafik bir sitenin trafiğine benzer. `wss`, `ws`in `tls` kilitli halidir. |
| `grpc`, `h2` ve `xhttp` | Trafiği bugünkü sitelerin olağan isteklerine benzetirler. |
| `quic`, `kcp` ve `udp` | UDP üzerinde çalışırlar. Paketlerin çok kaybolduğu bir rotada bazen `tcp`den daha hızlıdırlar. |
| `h3` ve `wts` | UDP üzerinde çalışan HTTP/3 üzerinde çalışırlar, bu yüzden kontrol portuna UDP ile erişilebilmelidir. `wts` yani WebTransport. |
| `salamander` | Hysteria’daki bir yöntem; `quic` paketlerini karıştırır ki sıradan QUIC’e benzemesinler. |
| `faketcp` | UDP paketlerini TCP gibi gösterir; UDP’yi yavaşlatan ya da kapatan ağlar için. Şifreleme yok. |
| `nat` | Portu Linux’un kendi `nftables`ı ile doğrudan diğer sunucuya gönderir. Şifreleme yok. |
| `noise` | İki sunucu arasında sertifikasız hafif şifreleme. |
| `reality` | Xray’in, bağlantıyı başka bir ünlü siteye bağlanmak gibi gösteren ve sertifika gerektirmeyen yöntemi. |
| `https` | Shift Tunnel’da, dışarıdan bir siteyi ziyaret eden tarayıcıya benzeyen ve tüm portları taşıyan bağlantı. |
| `icmp` | Trafiği `ping` komutunun gönderdiği aynı paketlerde taşır. |
| `doh` ve `dot` ve DNS motorları | Trafiği DNS sorgularında taşırlar; yani site adını IP’ye çeviren aynı sistemde. Yavaştır, ama bazen tek açık yoldur. |
| `gre`, `ipip`, `sit` ve `ip6ip6` | Kernel Link’te, Linux’un kendisinin ayrı bir program olmadan oluşturduğu tünel. Hafif ve hızlıdır, ama şifreleme yok. IPX’in de `gre` ve `ipip` yöntemleri vardır, ama orada IPX veriyi kendisi şifreler. |
| `gre-udp` ve `ipip-udp` | UDP paketlerinin içine giren aynı `gre` ve `ipip`. İki sunucunun da IPv4 adresi olmalıdır. |

## Seçiminizi nasıl test edersiniz?

1. Önce panelin önerdiği değerlerle yalnızca bir deneme hizmeti oluşturun.
1. Kullanıcı tarafından aynı uygulamanın gerçek isteğini deneyin. Örneğin hizmet UDP ise onu bir UDP uygulamasıyla deneyin.
1. Trafik geçiyor ama hız ya da kararlılık uygun değilse aynı sunucularda ve aynı hizmette iki yöntemi karşılaştırın. Sorunu anlamak için [hız ve kararlılık ölçümü](../performance/) ve [bağlantı sorun giderme](../troubleshooting/) bölümlerinden yardım alabilirsiniz.

## Paneldeki “Protokoller” sayfası

“Protokoller” menüsü bu panelin tüm motorlarının listesini, panel paketinde geldikleri gibi gösterir. Bir motorun planınızda olup olmadığını ya da hangi taşıma yöntemleri olduğunu öğrenmek istediğinizde bu sayfa “Tünel oluştur” formundan daha hızlıdır. Her motor için şunları görürsünüz:

- **“Plan”:** “Free”, Pro ya da Plus. “Bazı ayarlar Pro ile” demek motorun kendisi ücretsiz, ama bazı seçenekleri ücretlidir.
- **“Sürüm”:** Panelle birlikte gelen motor programının sürümü. “Panele yerleşik” demek motorun ayrı bir programı yoktur ve işini düğüm ile sunucu çekirdeği yapar.
- **“Taşıma yöntemleri”:** O motorun taşıma yöntemleri. Her adın anlamı [yukarıdaki tabloda](#taşıma-yöntemi-adları-sade-bir-dille) verilmiştir.
- **“Desteklenen trafik”:** TCP, UDP, “Ham paketler” (bağlantı yerine ağ paketlerini taşıyan motorlar), “DNS üzerinden” ve IPv6’da da çalışıp çalışmadığı. Sarı “Şifreleme yok” etiketi bu motorun iki sunucu arasındaki trafiği şifrelemediği anlamına gelir.
- **“Lisans”:** Motorun kendi açık kaynak lisansı, örneğin `MIT` ya da `Apache-2.0`.

## Formda bir seçenek neden devre dışı?

Bağlantı yönü, hizmet protokolü, sunucuların mimarisi ve lisans hangi seçeneklerin kullanılabilir olacağını belirler. Bir motor ya da taşıma yöntemi devre dışıysa yanındaki açıklamayı okuyun. Örneğin bazı yöntemler yalnızca `amd64` üzerinde kullanılabilir ve bazıları hizmetin yalnızca tek bir portunu taşır.

## Sonraki adım

Tahmin etmek yerine motorları kendi iki sunucunuzda deneyin: [Tünel Bulucu](../tunnel-finder/).
