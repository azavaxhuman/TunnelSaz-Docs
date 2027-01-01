---
title: Gizlilik
description: Panel, sunucular ve TunnelSaz botu hangi veriyi nereye gönderir ve neler saklanır.
---

TunnelSaz paneli ve sunucuları sizin kendi sunucularınızda çalışır. Bu sayfa, bunlardan hangi verinin dışarı çıktığını ve lisans botunun neleri sakladığını anlatır.

## Kendi sunucularınızda kalanlar

Bunlar sunucularınızdan dışarı çıkmaz:

- Sunucu, adres, hizmet, tünel ve yönlendirme listeleri
- Kullanıcıların trafiği ve trafik istatistikleri
- Yapılandırmalar ve subscription bağlantıları
- Günlükler, yedekler, yönetici hesapları ve parolalar

Lisans hizmeti sunucu listenizi almaz. Sunucu ekleme ve silme de onunla hiçbir temas kurmaz. Ama panel sunucularından biri üzerinden hizmete ulaşırsa o sunucunun IP adresi isteğin IP’si olarak görünür ve kaydedilir. Ayrıca her istekte her ücretli sunucu için bir rastgele sayı bulunur; bu sayede bu sunucuların yaklaşık sayısı anlaşılır.

## Panelin lisans hizmetine gönderdikleri

Panel birkaç dakikada bir lisans almak ve [çevrimiçi doğrulamayı](../license/#çevrimiçi-doğrulama) yenilemek için lisans hizmetine bağlanır: doğrudan, isteği yalnızca ileten bir alan adı üzerinden ya da sunucularından biri üzerinden. Her istek panelin kendi anahtarıyla imzalanır ve şunları içerir:

- Panel kurulumunun kimliği, yani etkinleştirme kodunun kendisi
- Panelin IP’si. Hizmet, isteğin geldiği IP’yi de görür.
- Panel sunucusunun makine kimliğinin hash’i. Kimliğin kendisi gönderilmez.
- Panelin sürümü
- Lisansın kimliği ve panelin şu anda sahip olduğu çevrimiçi doğrulama
- İstek zamanı ve panel ile sunucuları için birkaç tek kullanımlık rastgele sayı
- Kurulumun sağlığı hakkında kısa ve şifrelenmiş bir rapor; örneğin panel dosyalarının yayınlanan sürümle aynı olup olmadığı

Lisans hizmetinin yanıtı imzalıdır ve panelin son sürüm numarasını da içerir. Panel onunla yalnızca güncelleme iletisini gösterir; kendisi bir şey indirmez ya da kurmaz.

Lisans hizmeti her panel için görüldüğü yerleri saklar; yani panel IP’si, istek IP’si ve makine hash’i, her biri ilk ve son görülme zamanıyla birlikte. Bu, [her anda tek panel](../license/#her-anda-tek-panel) kuralı ve lisans kopyalarını bulmak içindir. 90 gün boyunca görülmeyen yer silinir, ama lisansı olan panelin makine hash’i kalır.

## Botun sakladıkları

[@Tunnelsazbot](https://t.me/Tunnelsazbot) botu, lisans vermek ve destek için şunları saklar:

- Telegram hesabınızın kimliği, kullanıcı adı ve dili
- Kaydettiğiniz panellerin kurulum kimliği ve IP’si
- Siparişler, ödemeler, işlem hash’leri, gönderdiğiniz makbuzlar ve cüzdan işlemleri
- “Destek” bölümüne gönderdiğiniz iletiler, fotoğraflar ve dosyalar
- Fiyatlara baktığınız veya satın almaya başladığınız günler. Yalnızca adımın adı ve zamanı saklanır, mesajlarınızın metni saklanmaz ve bunlar 90 gün sonra silinir
- Desteğin talebinizi takip etmek için yazdığı kısa notlar

Bot bunlardan günlük satış istatistikleri de çıkarır, örneğin her günkü satın alma sayısı. Bunlar yalnızca sayıdır, kimsenin adını veya kimliğini içermez ve silinmez.

Kripto para ödemeleri o kripto paranın genel ağında kaydedilir ve herkes tarafından görülebilir.

## Diğer bağlantılar

- **Telegram bildirimi:** Bildirimler bizim botumuzla değil, kendi botunuzla ve kendi verdiğiniz Sohbet kimliği’ne gönderilir. Panel `api.telegram.org` adresine doğrudan ya da sunucularından biri üzerinden bağlanır.
- **Sunucu ülkesi:** Her sunucu haritadaki yerini göstermek için kendi ülkesini Cloudflare şirketinin trace hizmetine sorar.
- **Yapılandırma testi ve rota ölçümü:** Bu testlerde deneme indirmesi için varsayılan olarak Cloudflare ve Google’ın genel adresleri kullanılır. Test ayarlarında başka bir adres verilebilir.
- **Let’s Encrypt sertifikası:** Yalnızca kendiniz seçerseniz.
- **Kurulum ve güncelleme:** Çevrimiçi kurulum dosyaları TunnelSaz’ın resmi sürümünden alır. Sunucu kurulumunda “Panel komutu” ya da çevrimdışı yöntemle sunucu dosyayı panelin kendisinden ya da kendi klasöründen alır.
- **Destek paketi:** “Günlükler” sayfasında oluşturduğunuz dosya bize yalnızca siz gönderirseniz ulaşır. Bu dosyada sunucu adresleri yerine adları bulunur; adresleri ekle seçeneğini açmadıkça.

## Soru

Verilerinizle ilgili her soru için botta “Destek” düğmesine basın.

Bu metin her zaman değişebilir. TunnelSaz'ı kullanmaya devam etmek yeni sürümü kabul ettiğiniz anlamına gelir.
