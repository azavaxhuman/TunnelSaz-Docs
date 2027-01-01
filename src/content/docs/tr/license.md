---
title: Lisans ve çevrimiçi doğrulama
description: Ücretsiz lisans alın, ücretli lisansın çevrimiçi doğrulamasını tanıyın ve panel lisans hizmetine ulaşamazsa ne olacağını öğrenin.
---

Bu sayfa lisansın (license) ne olduğunu, ücretsiz lisansın nasıl alınacağını ve ücretli lisansın çevrimiçi doğrulamasının (online check) nasıl çalıştığını anlatır. Okuduktan sonra panel lisans hizmetine ulaşamazsa ne olacağını ve elinizden neyin geleceğini bilirsiniz.

Plan, sınırlar ve panelin özellikleri yalnızca imzalı lisanstan okunur. Lisans etkinleşene kadar sunucular hiçbir tünel çalıştırmaz. Yani ücretsiz plan da lisans ister. Lisansı Telegram botu [@Tunnelsazbot](https://t.me/Tunnelsazbot) üzerinden alırsınız.

Her lisans tek bir panel kurulumuna bağlıdır. Her sunucunun düğümü de lisansı ayrıca doğrular ve onu aynı sunucuda saklar.

## Ücretsiz lisans alma

1. Panelde “Lisans” sayfasına gidin ve “Etkinleştirme kodunu kopyala” düğmesine basın. Bu kod, bu panel kurulumunun kimliğidir.
2. Botu “Lisans botunu aç” ya da doğrudan Telegram üzerinden açın. İlk seferde bot kullanım koşullarını gösterir. Okuyun ve “Koşulları kabul ediyorum” düğmesine basın. Bot bir kanala katılmanızı isterse katılın ve “Katıldım” düğmesine basın.
3. Botta “Panel ekle” düğmesine basın ve etkinleştirme kodunu gönderin.
4. Bot panel sunucusunun IP adresini sorar. Kendi İran sunucunuzun IP adresini gönderin; bu kılavuzun `IP_IR` dediği adres. `IP_IR` ifadesinin kendisini göndermeyin.
5. Bot ücretsiz lisansı düzenler. Panelin internet erişimi varsa, panelin “Lisans” sayfasında “Lisansı otomatik al” düğmesine basın. Yoksa botun gönderdiği metnin tamamını kopyalayın ve “Lisansı uygula” kutusuna koyun.

![Etkinleştirme kodu ve otomatik alma düğmesiyle “Lisans” sayfası](../../../assets/shots/tr/license.png)

Her Telegram hesabının yalnızca bir ücretsiz lisansı vardır. Paneli sıfırdan ya da başka bir sunucuya kurduysanız “Panel ekle” yerine [lisansı başka panele aktarın](#lisansı-başka-panele-aktarma).

Ücretsiz lisansın çevrimiçi doğrulaması yoktur. Ücretsiz planın tünelleri panel olmadan ve lisans hizmeti olmadan da çalışır.

## Lisans sayfası

- **Lisans durumu:** Plan, lisans kimliği, düzenlenme tarihi, bitiş ve sınırlar; kullanılan değerle birlikte. Ücretli lisansta “Çevrimiçi doğrulama bitişi” ve “Son yenileme” de görünür.
- **Etkinleştirme kodu:** Botta gönderdiğiniz kod ve “Lisansı otomatik al” düğmesi.
- **Lisansı uygula:** Ücretsiz lisans metni, elle isteğin yanıtı ya da desteğin verdiği yenileme kodu içindir. Yeni lisans mevcut lisansın yerini alır ve panel onu tüm sunuculara gönderir.
- **Elle istek metni:** Yalnızca ücretli lisans için. [Aşağıda](#lisans-hizmetine-hiçbir-yol-olmadığında) açıklanmıştır.
- **Sunuculardaki lisans:** Her sunucuda lisansın durumu.
- **Çalışan hizmetler:** Plan tüm hizmetlere yetmediğinde ya da ücretli lisansın süresi dolmak üzere olduğunda hizmetlerin sırasını burada belirlersiniz. Hizmetler bu listenin sırasına göre yerleşir; bu yüzden daha önemli hizmeti yukarı taşıyın.

## Lisans durumları

| Durum | Ne demek ve ne yapmalı |
| --- | --- |
| Etkin | Lisans geçerlidir. |
| Etkin değil | Bu panel için henüz lisansa kayıt yapılmamıştır. Ücretsiz lisansı bottan alın. |
| Süresi doldu | Ücretli planın süresi bitmiş ve panel ile sunucular ücretsiz planın sınırlarıyla çalışır. Yenilemeyle her şey geri gelir. |
| Henüz geçerli değil | Lisansın başlangıç zamanı henüz gelmemiştir. Panel bu zamanı sunucu saatiyle değil, lisans hizmetinin zamanıyla karşılaştırır. “Lisansı otomatik al” düğmesine yeniden basın; sürerse desteğe yazın. |
| İptal edildi | Bottan yeni bir lisans alın. |
| Geçersiz | İmza doğru değil, lisans başka bir kuruluma ait ya da metin bozuk. Metni yeniden ve eksiksiz kopyalayın. |

Ücretli lisans geçici olarak askıya alınırsa panel, lisans geri gelene kadar ücretsiz planla çalışır. Takip için botta “Destek” düğmesine basın.

## Çevrimiçi doğrulama

Ücretli lisansın (Pro ve Plus) 4 günlük bir “çevrimiçi doğrulaması” vardır. Panel herkaç dakikada bir lisans hizmetine kendisi gider ve çevrimiçi doğrulamayı sessizce yeniler. Panel hizmete doğrudan ulaşamazsa ona erişimi olan sunucularından biri üzerinden gider. “Lisans” sayfası doğrulamanın en son hangi yoldan alındığını gösterir.

:::tip[Bir örnek]
Çevrimiçi doğrulama, her seferinde yaklaşık 4 gün geçerli olan bir kulüp kartı gibidir. Panel sık sık hizmete gider ve kart birkaç saatte bir yeniden damgalanır. Panelin interneti kesilirse ücretli tüneller son damgadan yaklaşık 4 gün daha çalışır; yani en az 3 gün birkaç saat. Bağlantı bundan önce geri gelirse kart yeniden damgalanır ve hiçbir şey kesilmez.
:::

Bot ücretli lisansın metnini göndermez. Satın alma, yenileme ya da yükseltmeden sonra panel yeni lisansı kendisi alır. Bunu hızlandırmak için “Lisans” sayfasında “Lisansı otomatik al” düğmesine basın.

Çevrimiçi doğrulama hiçbir zaman aboneliğin bitişini geçmez. Sunucu saatinin de etkisi yoktur; çünkü panel ve sunucular lisans zamanını yalnızca hizmetin imzalı yanıtından alır.

### Panel lisans hizmetine ulaşamadığında

Çevrimiçi doğrulama yenilenmezse şunlar sırayla olur:

1. **Bitişten bir gün önce:** “Lisans” sayfası, panel belirli bir zamana kadar bağlanamazsa ücretli tünellerin duracağı uyarısını verir. [Telegram bildirimi](../telegram-alerts/) açıksa aynı uyarı kendi botunuza da gelir.
2. **Çevrimiçi doğrulamanın sonunda:** Ücretli tüneller ve ücretsiz planın sınırları dışındaki her şey durur. Sunucular bunu kendileri yapar, panel erişilemez olsa bile. Bağlantı kurulana kadar yeni bir ücretli tünel ya da özellik de oluşturulamaz veya değiştirilemez.
3. **Bağlantı yeniden kurulduğunda:** Hiçbir şey silinmemiştir. Tüm tüneller kendiliğinden yeniden çalışır.

Yani uyarıyı gördüğünüzde panel sunucusunun internetini kontrol edin ya da sunucularından en az birinin lisans hizmetine ulaştığından emin olun. Sorun sürerse botta desteğe yazın.

### Yeniden başlatma sonrası

Bir yeniden başlatmadan sonra (sunucunun kapanıp açılması) ya da panel veya düğüm programının yeniden başlatılmasından sonra (kapanıp yeniden açılması) ücretli tüneller ilk yeni doğrulamaya kadar bekler. Panelin lisans hizmetine yolu varsa bu yalnızca birkaç saniye sürer. Ücretsiz planın tünelleri beklemez.

Panel kapalıyken yeniden başlatılan sunucu, yeni doğrulamayı yalnızca panel üzerinden alır. Bu yüzden o sunucudaki ücretli tüneller panel açılana kadar bekler.

### Lisans hizmetine hiçbir yol olmadığında

Ne panel ne de sunucularından herhangi biri lisans hizmetine ulaşamıyorsa çevrimiçi doğrulama elle alınabilir:

1. “Lisans” sayfasında “Elle istek metni” bölümünde “İstek metnini oluştur” düğmesine basın.
2. İstek metninin tamamını kopyalayın.
3. Destek genel bir internet kesintisi duyurduysa metni bota gönderin. Diğer zamanlarda desteğe gönderin.
4. Bot ya da destek bir yanıt metni döndürür. Onu aynı sayfadaki “Lisansı uygula” kutusuna koyun.

Birkaç not:

- Yanıt yalnızca o istek içindir ve 3 güne kadar geçerlidir. Yanıtı koyana kadar paneli yeniden başlatmayın. Yeniden başlarsa yeni bir istek metni oluşturun.
- Bot, duyurulan kesintide yalnızca panel sahibinin hesabından ve her lisans için en fazla 3 günde bir yanıt verir. Her yanıt 4 günlük çevrimiçi doğrulama sağlar; bu yüzden her 3 günde bir yeni istek gönderirseniz ücretli tüneller durmaz.
- Panel yanıtı tüm sunucularına da iletir.

Destek herhangi bir nedenle bir “yenileme kodu” verirse onu da “Lisansı uygula” kutusuna koyun.

## Her anda tek panel

Ücretli lisans her anda yalnızca panelin tek bir kopyasında çalışır. Paneli ya da lisansını başka bir sunucuya kopyalamak onu orada ücretli yapmaz. Aynı panel başka bir yerde de açılırsa, örneğin yeni sunucuya geri yüklediğiniz bir yedekle:

- **Önceki kopya 24 saattir lisans hizmetine bağlanmadıysa,** yani önceki sunucu kapalıysa, lisans otomatik olarak yeni kopyaya geçer. Bot bunu bildirir ve iletisinde “Bu ben değildim” düğmesi vardır.
- **Önceki kopya hâlâ bağlıysa,** lisans onda kalır ve bot sorar. “Yeni paneli tut” ile lisans yeni kopyaya geçer. Önceki kopya hizmetle bir sonraki iletişiminde, yani en geç yarım saat içinde, ücretli tünelleri durdurur.
- **“Bu ben değildim”:** Taşıma sizin işiniz değildiyse bu düğmeye basın. Lisans önceki kopyaya döner ve yeni kopya bir daha doğrulama almaz. Düğmeye yanlışlıkla kendi sunucunuzda bastıysanız desteğe yazın.

Bu iki durumdan biri olana kadar yeni kopya ücretli çalışmaz ve “Lisans” sayfası şunu söyler: “Bu lisans şu anda panelin başka bir kopyasında etkin”.

## Lisansı başka panele aktarma

İki yol vardır:

- **Aynı paneli yedekle taşıma:** Yeni sunucuda önce yedeği geri yükleyin, sonra kurulum betiğini çalıştırın ([paneli yeni sunucuya taşıma](../maintenance/#paneli-yeni-sunucuya-taşıma)). Etkinleştirme kodu aynı kalır ve lisans [her anda tek panel](#her-anda-tek-panel) kuralıyla taşınır.
- **Yeni bir kuruluma aktarma:** Paneli sıfırdan kurduysanız etkinleştirme kodu değişti. Botta “Taşıma yöntemi” düğmesine basın, önceki paneli seçin, yeni panelin etkinleştirme kodunu ve ardından yeni panel sunucusunun IP adresini gönderin.

Her 30 günde ücretsiz aktarım sınırı ücretsiz lisansta 1, Pro’da 10, Plus’ta 30 kezdir. Bundan fazlası yalnızca Pro ve Plus için aktarılır ve her seferinde cüzdandan bir ücret düşer; bot bunu onaydan önce gösterir. Hiçbir lisans 24 saatte 3 kezden fazla aktarılmaz.

Ücretli lisansı lisans hizmetine ulaşamayan bir panele aktarırsanız bot, onu çalıştırmak için bir ücretsiz lisans metni de gönderir. Onunla paneli çalıştırın ve lisans hizmetine erişimi olan bir sunucuyu ona bağlayın. Ücretli lisans aynı sunucu üzerinden otomatik olarak gelir.

## Sonraki adım

Sunucular bağlıysa ve lisans etkinse, [ilk tüneli oluşturun](../quickstart/). Satın alma ve yenileme için [planlar ve satın alma](../plans/) bölümüne bakın.
