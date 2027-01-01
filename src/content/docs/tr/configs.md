---
title: Config’lerim ve tünel testi
description: Kendi v2ray bağlantılarınızı panelde tutun ve onları doğrudan ya da bir tünelin içinden test edin.
---

Kullanıcılarınız v2rayNG ya da Hiddify gibi uygulamalarla bağlanıyorsa her birinin bir “yapılandırması” vardır: `vless://` ya da `vmess://` gibi bir önekle başlayan ve uygulamanın nereye, nasıl bağlanacağını söyleyen bir bağlantı. “Config’lerim” sayfası bu bağlantıları panelde tutar; böylece gerçekten çalışıp çalışmadıklarını, hem de kullanıcının gittiği aynı yoldan görürsünüz. Bu sayfayı okuduktan sonra bir yapılandırma ekleyip test edebilir ve sonuçtan sorunun tünelden mi yoksa yapılandırmanın kendisinden mi kaynaklandığını anlayabilirsiniz.

## Yapılandırma ekleme

1. “Config’lerim” menüsünde “Yapılandırma ekle” düğmesine basın.
1. Bağlantıları “Bağlantılar” alanına yapıştırın, her bağlantı bir satırda. `vless`, `vmess`, `trojan` ve `ss` bağlantıları kabul edilir, her seferinde en fazla 200 bağlantı. TLS veya Reality kullanmayan yapılandırma da kabul edilir. Böyle bir `vless` veya `trojan` yapılandırmasının yanında “Şifrelenmemiş” yazar. Bir bağlantı kabul edilmezse panel hangi bölümünün sorunlu olduğunu söyler.
1. “Ad” isteğe bağlıdır. Boş bırakılırsa bağlantının içindeki ad ya da sunucu adresi konur.
1. “Yapılandırmaları ekle” düğmesine basın. Yinelenen bağlantı atlanır.

Tam bağlantı yalnızca panelde saklanır ve bir daha gösterilmez. Yani panel, bağlantıları yeniden kopyalamak için saklama yeri değildir; bağlantıların aslını başka bir yerde de bulundurun. Tüm panel en fazla 500 yapılandırma saklar.

## Abonelik ekleme

Abonelik (subscription), arkasında bir yapılandırma listesi bulunan bir bağlantıdır; 3x-ui ya da Marzban gibi panellerin her kullanıcıya verdiği bağlantı gibi.

1. “Abonelik ekle” düğmesine basın ve “Abonelik bağlantısı” alanına yapıştırın.
1. Panel bağlantıyı açar ve içindeki yapılandırmaları ekler. Her abonelik en fazla 200 yapılandırma getirir ve panel en fazla 20 abonelik saklar.
1. Her aboneliğin yapılandırmaları o aboneliğin adı altında listelenir.

Aboneliği istediğiniz zaman “Yenile” ile güncelleyin. “Düzenle” içinde “Otomatik güncelleme” seçeneğini her 10 dakikada, her 1 saatte, her 6 saatte, her 24 saatte ya da 10 dakika ile bir hafta arasında istediğiniz bir sayıya ayarlayabilir, veya “Kapalı” yapabilirsiniz. Güncelleme başarısız olursa panel bir saat sonra yeniden dener.

## Bir yapılandırmayı doğrudan test etme

Her yapılandırmanın menüsünden “Yapılandırmayı test et” düğmesine basın.

1. **“Test sunucusu”:** Test bu sunucunun kendisinden yapılır. Genellikle kaynak sunucu ya da panel sunucusu.
1. **“İndirme adresi”:** İndirme hızını ölçmek için kullanılan dosya. Hazır seçeneklerden birini seçin ya da “Özel adres” yazın.
1. **“Saniye”:** İndirme süresi. Varsayılan 4 saniyedir. Başka bir süre, 1 ile 15 saniye arasında, Pro ve Plus planlarında yer alır.
1. “Testi başlat” düğmesine basın. Test en fazla bir dakika sürer.

Seçilen sunucu Xray programını aynı yapılandırmayla başlatır ve dört aşamadan arka arkaya geçer: “Xray’i başlat”, “Bağlan”, “Gecikme” ve “İndirme”. Sonuç ya “Çalışıyor” olur; eşleşme süresi, gecikme, jitter (gecikme dalgalanması) ve indirme hızıyla birlikte; ya da “... aşamasında kaldı” olur. Sonucun altındaki “Xray günlüğü” tam hatayı gösterir.

| Kaldığı yer | Anlamı |
| --- | --- |
| Xray’i başlat | Xray bu yapılandırmayla başlamadı: bağlantı eksik ya da Xray ayarlarından birini tanımıyor. “Xray günlüğü” tam nedeni söyler |
| Bağlan | Yapılandırma üzerinden “İndirme adresi”ne giden ilk istek yanıt almadı. Ya yapılandırmanın sunucusuna erişilemiyor ya da adres, port veya `uuid`, parola gibi ayarlar o sunucuyla uyuşmuyor |
| Gecikme | İlk istek yanıt aldı ama sonraki istekler almadı. Bağlantı kararsız |
| İndirme | Çalışıyor ama dosya indirilemedi. Başka bir “İndirme adresi” deneyin |

:::note[Ücretsiz planda hız sınırı]
Ücretsiz planda indirme hızı en fazla 10 megabit/saniye olarak ölçülür ve sonuç bunu söyler: “İndirme hızı bu planda en fazla ... ölçülür.” Yani yapılandırma daha hızlı olabilir; bu sayı ölçümün sınırıdır, gerçek hız değildir.
:::

## Tünelin içinden test etme

Bu, her tünelin menüsündeki “Hız testi” ile aynıdır ([hizmet ve tünel yönetimi](../services/#her-tünelin-menüsü)) ve Pro ile Plus planlarında yer alır. Bu sefer yapılandırma, kaynak sunucudan ve aynı tünelin içinden varış sunucusuna bağlanır; yani kullanıcının gittiği aynı yoldan.

Örnek: Kullanıcılarınız `IP_IR:18080` adresine bağlanır ve Xray yurt dışı sunucusunda `8080` portunu dinler. `IP_KHAREJ` adresli ve `8080` portlu bir yapılandırma ekleyin ve tünel menüsünden “Hız testi”ni çalıştırın. Panel yapılandırmayı kendisi İran sunucusunun `18080` portuna taşır ve tünelin içinden test eder.

- **“Hizmet portu”:** “Otomatik” seçiliyken panel, hedef portu yapılandırmanın portuyla aynı olan hizmetin portunu seçer. Hiçbiri uymuyorsa portu kendiniz seçin.
- Yalnızca TCP hizmeti v2ray yapılandırmasını taşır. UDP hizmetinde bu seçenek yoktur.
- Yalnızca şu anda trafik taşıyan tünel test edilir. “Bu tünel şu anda trafik taşımıyor. Önce bu tünele geçin.” iletisini görürseniz önce o tünele geçin. [Yük dengelemede](../load-balancing/) “Yük dengelemede” olan her tünel test edilir.
- SOCKS5 ağ geçidinin arkasındaki port şu anda yapılandırmayla test edilmiyor.

Yapılandırma doğrudan testte “Çalışıyor”sa ama tünelin içinden çalışmıyorsa sorun tüneldendir; [tünel sorun giderme](../troubleshooting/tunnels/) bölümüne bakın. İkisi de bozuksa sorun yapılandırmanın kendisinde ya da varış sunucusundadır.

### Her hizmetin test yapılandırması

Pro ve Plus planlarında her hizmette bir “Test yapılandırması” seçebilirsiniz; böylece “Tünel testi” penceresi bunu önceden seçmiş olur. Hizmet son sonucu da gösterir: “Son test: ...”.

## Yapılandırmalarla yapılabilecek diğer işler

- **Tünel Bulucu:** Pro planında [Tünel Bulucu](../tunnel-finder/), deneme trafiği yerine kendi yapılandırmanızı her TCP tünelinin içinden test edebilir (“Kendi yapılandırmamla test et”).
- **Port yönlendirme:** Pro ve Plus planlarında her [port yönlendirme](../port-forward/) menüsünde “Yapılandırmayla test et” bulunur. Sunucusu yönlendirmenin hedef adresi olan yapılandırmayı seçin. Sunucu aynı yönlendirme üzerinden yapılandırmanın sunucusuna bağlanır ve hızı ölçer. Yönlendirme yalnızca UDP için test edilmez.
- **Panel bağlantısı için proxy:** Panel bir sunucuya doğrudan bağlanamıyorsa yapılandırmalarınızdan biri üzerinden bağlanabilir ([sunucuyu düzenle](../servers/#sunucuyu-düzenleme)).
- **Düzenleme:** Her yapılandırmanın menüsünden. Adı, sunucu adresini, portu ve SNI değerini değiştirebilir veya tüm bilgilerin yerine geçecek yeni bir bağlantı yapıştırabilirsiniz. Geçerli bağlantı güvenlik için gösterilmez. Abonelikten gelen yapılandırmanın yalnızca adı değişir.
- **Silme:** Her yapılandırmanın menüsünden. Yapılandırmayı silmek tünellere ve hizmetlere dokunmaz. Aboneliği silmek ondan gelen yapılandırmaları da siler.

## Sonraki adım

İki tüneli sayıyla karşılaştırmak için [hız ve kararlılık ölçümü](../performance/) bölümüne bakın.
