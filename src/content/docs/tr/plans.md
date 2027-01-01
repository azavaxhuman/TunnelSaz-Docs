---
title: Planlar ve satın alma
description: Free, Pro ve Plus planlarını karşılaştırın ve aboneliği botta satın alın, yenileyin ya da yükseltin.
---

Bu sayfa planları karşılaştırır ve aboneliği nasıl satın alacağınızı, yenileyeceğinizi ya da yükselteceğinizi anlatır. Okuduktan sonra uygun planı seçebilir ve parasını ödeyebilirsiniz.

TunnelSaz’ın üç planı vardır: Free (ücretsiz), Pro ve Plus. Ücretli planlar aylıktır (30 gün) ve Telegram botu [@Tunnelsazbot](https://t.me/Tunnelsazbot) üzerinden satın alınır. Bu kılavuz yazılırken Pro aylık 3 dolar ve Plus aylık 6 dolardır. Güncel fiyatı botun kendisi söyler ve her siparişin kesin tutarını da bot hesaplar.

## Planların karşılaştırması

| | Free | Pro | Plus |
| --- | --- | --- | --- |
| Sunucu, panelin üzerinde çalıştığı sunucu dahil | 2 | 10 | 30 |
| Hizmet | 1 | 5 | Sınırsız |
| Hizmet başına tünel | 2 | 5 | Sınırsız |
| Hizmet başına port | 1 | 50 | Sınırsız |
| Tüneller panel olmadan da çalışır | Var | Çevrimiçi doğrulama bitişine kadar | Çevrimiçi doğrulama bitişine kadar |
| Trafik grafiği ve hizmetlerin canlı durumu | Var | Var | Var |
| Kendi yapılandırmalarınızı her sunucudan test etme | Var | Var | Var |
| Tüneller arasında yük dengeleme | Yok | Var | Var |
| Otomatik yedek yol | Yok | Var | Var |
| Tünel testi ve gerçek yapılandırmayla sağlık kontrolü | Yok | Var | Var |
| Pro’ya özel motorlar | Yok | Var | Var |
| Tünel Bulucu | Panel ömrü boyunca 3 kez | Sınırsız | Sınırsız |
| Tünel Bulucu testlerinin trafik analizi | Yalnızca ilk çalıştırma | Var | Var |
| Zamanlanmış Tünel Bulucu ve uzun test | Yok | Var | Var |
| Tünel zinciri | Yok | En fazla 5 sunucu | En fazla 5 sunucu |
| Hizmet ve tünel için veri kotası | Yok | Var | Var |
| SOCKS5 ağ geçidi | Yok | Var | Var |
| Kendi botunuzda bildirimler ve yedek | Yalnızca giriş bildirimi | Var | Var |
| Kullanıcının gerçek IP’si | Yok | Yok | Var |
| Ek yönetici | Yok | Yok | Var |
| 30 gün içinde ücretsiz lisans aktarımı | 1 | 10 | 30 |

:::tip[Tablonun birkaç satırı sade bir dille]
- **Tünel zinciri:** Trafik tek tünel yerine birkaç sunucudan arka arkaya geçer; örneğin İran sunucusu, ardından bir ara sunucu ve sonra yurt dışı sunucusu ([tünel zinciri](../chain/)).
- **Kullanıcının gerçek IP’si:** Genellikle yurt dışı sunucusundaki uygulama kullanıcıların kendi IP’lerini görmez ve hepsini tek bir IP olarak görür: İran sunucusunun IP’si ya da hedef adres `127.0.0.1` ise aynı `127.0.0.1`. Bu özellikle Backhaul ve Frp gibi motorlarda her kullanıcının kendi IP’si de uygulamaya ulaşır. Uygulama PROXY protocol’ü anlamalıdır; yani bu IP’yi verinin yanında gönderen yöntemi.
- **Ek yönetici:** İş arkadaşınız kendi hesabıyla panele girer ve sizin parolanızı bilmesi gerekmez.
:::

Pro ve Plus’a özel motorlar şunlardır: Shift Tunnel ve Xray (ikisi de doğrudan ve ters), Hysteria 2, Chisel, WireGuard, AmneziaWG, IPX, WaterWall, WatTunnel, Paqet Plus, MasterDnsVPN, Slipstream ve Rathole Plus. Diğer motorlar Free planında da vardır.

Free planının tünelleri panel ve lisans hizmeti olmadan da çalışır. Ücretli tüneller [çevrimiçi doğrulama](../license/#çevrimiçi-doğrulama) gerektirir.

![“Planı yükselt” sayfası, üç plan ve sınırlarıyla](../../../assets/shots/tr/plans.png)

## Panelden satın alma

Panelde “Planı yükselt” sayfasına gidin ve “Pro’ya yükselt” ya da “Plus’a yükselt” düğmesine basın. Bot açılır ve panelinizi tanır. Panel henüz botta kayıtlı değilse bot önce onu kaydeder.

## Botta satın alma

1. Botta “Abonelik satın al” düğmesine basın.
1. Aboneliğin ait olduğu paneli seçin.
1. Planı seçin. Bot kodu, planı, süresi ve tutarıyla bir sipariş oluşturur.
1. [Ödeme yapın](#ödeme-yöntemleri).

Ödeme onaylandıktan sonra panel birkaç dakika içinde yeni lisansı kendisi alır ve bir şey girmeniz gerekmez. Hızlandırmak için panelin “Lisans” sayfasında “Lisansı otomatik al” düğmesine basın.

- **Yenileme:** Aynı planı zaten sahip olduğu bir panel için satın almak, mevcut dönemin sonuna 30 gün ekler.
- **Pro’dan Plus’a yükseltme:** Aynı anda etkin olur ve bitiş tarihi değişmez. Yalnızca kalan günlerin farkını ödersiniz.
- **Daha düşük plan:** Mevcut dönem bitmeden daha düşük plan satın alınamaz.

## Ödeme yöntemleri

### Ağ üzerinde otomatik ödeme

Botun kendileri için “Otomatik ödeme” düğmesini gösterdiği ağlar için, örneğin TRC20 ya da BEP20 üzerinde USDT, TRX ve BNB:

1. O ağın düğmesine basın. Bot kesin bir tutar ve bir adres verir ve her ikisi için kopyalama düğmesi vardır. Tutarın son rakamları bu siparişe özeldir ve ödeme onunla tanınır.
1. **Tam olarak aynı tutarı** **aynı ağda** aynı adrese gönderin. Daha az ya da daha fazla tutar otomatik onaylanmaz. TRX ve BNB tutarı o anki fiyatla hesaplanır ve 30 dakika geçerlidir. Süre geçtiyse ve hâlâ ödeme yapmadıysanız o tutarı göndermeyin ve düğmeye yeniden basın.
1. Bot ödemeyi genellikle birkaç dakika içinde kendisi bulur. Ağı seçtikten sonra bot hash istediyse ya da ödemeden sonra 10 dakika içinde haber gelmediyse işlem hash’ini ya da explorer’daki bağlantısını bota gönderin.

:::tip[Ağ ve işlem hash’i ne demek?]
Bir dijital para birden çok ayrı ağda taşınabilir; hem trenle hem uçakla gelen bir ürün gibi. USDT hem TRON ağında (TRC20 adıyla) hem de BNB Smart Chain’de (BEP20 adıyla) vardır. Gönderirken cüzdanınızda botta düğmesine bastığınız aynı ağı seçin. Başka bir ağa giden para bu siparişe ulaşmaz. İşlem hash’i de ödemenin takip numarasıdır, bankadaki takip kodu gibi. Cüzdan gönderdikten sonra onu gösterir ve explorer, aynı numarayla ödemenin ayrıntılarını gösteren sitedir.
:::

Bot ödemeyi ağda kendisi kontrol eder ve sonucu orada gönderir. Ağ onayı genellikle birkaç dakika sürer. Hash’i gönderdiyseniz ve durumu görmek istiyorsanız aynı hash’i yeniden gönderin. Otomatik onaylanmayan ödeme destek incelemesine gider.

### Makbuzla ödeme

Otomatik düğmesi olmayan bir ağla ödeme yapıyorsanız tutarı botun gösterdiği adreslerden birine gönderin ve makbuzun fotoğrafını bota gönderin. İşlem hash’iniz varsa onu fotoğrafın açıklamasına yazın. Ödeme destek incelemesinden sonra onaylanır.

### Cüzdan

“Cüzdan” bakiye, otomatik yenileme durumu ve son işlemleri gösterir.

- **Cüzdan yükleme:** Hazır tutarlardan birini ya da “Özel tutar”ı seçin ve yukarıdaki gibi ödeyin.
- **Cüzdandan ödeme:** Satın alırken bakiye yeterliyse “Cüzdandan öde” düğmesine basın. Lisans aynı anda etkinleşir.
- **Otomatik yenileme:** Her Pro ya da Plus lisansının bitişinden bir gün önce bakiye yeterliyse aynı plan aynı panel için cüzdandan yenilenir. Bakiye azsa bot haber verir. Bitişten sonraki 3 gün içinde cüzdanı doldurursanız yenileme o anda yapılır ve yeni dönem o andan başlar.

Cüzdan bakiyesi çekilemez ve yalnızca bu botta harcanır. Lisansın ek aktarımlarının ücreti de cüzdandan düşülür.

## Abonelik bitmeden önce

Bitişten birkaç gün önce bot haber verir ve “Lisans” sayfası bitişten sonra hangi hizmetlerin kalacağını gösterir. Bitiş anından itibaren panel ve sunucular Free planının sınırlarıyla çalışır ve yalnızca yukarıdaki listede üstte bıraktığınız hizmetler kalır. Yenilediğinizde hepsi geri gelir.

## Önemli notlar

- Ödenen para, yanlış ağa ya da adrese giden tutar ve fiyat değişimi, hepsi [kullanım koşulları](../terms/) bölümünde yer alır.
- Bir planın satışı geçici olarak kapalıysa bot bunu söyler.
- Ödeme ile ilgili her soru ya da sorun için botta “Destek” düğmesine basın. Desteğin yanıtı aynı botta gelir.

## Sonraki adım

Henüz ücretsiz lisansınız yoksa [onu bottan alın](../license/#ücretsiz-lisans-alma).
