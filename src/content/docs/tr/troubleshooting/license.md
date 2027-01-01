---
title: Lisans
description: Etkinleşmeyen lisans, yenilenmeyen çevrimiçi doğrulama, durdurulan ücretli tüneller ve “Lisans” sayfasının iletileri.
sidebar:
  order: 6
---

Bu sayfadaki iletileri panelin “Lisans” sayfasında görürsünüz. Çevrimiçi doğrulamanın ne olduğunu bilmiyorsanız önce [lisans ve çevrimiçi doğrulama](../../license/) bölümünü okuyun.

## Lisans “Etkin değil”

**Belirti:** Hiçbir tünel çalışmaz ve “Lisans” sayfası lisans için “Etkin değil” der.

**Neden olur:** Ücretsiz planla bile her panel bir lisans gerektirir. Lisans etkinleşene kadar sunucular hiçbir tünel çalıştırmaz.

**Ne yapmalı:** [Ücretsiz lisansı alın](../../license/#ücretsiz-lisans-alma). Etkinleştirme kodunu aynı “Lisans” sayfasından botta gönderin.

**Düzeldiğini nereden anlarsınız:** “Lisans” sayfası planı gösterir ve tüneller birkaç saniye sonra “Etkin” olur.

## “Bu panel henüz botta etkinleştirilmedi.”

**Belirti:** “Lisansı otomatik al” düğmesine bastıktan sonra aynı ileti gelir.

**Neden olur:** Bu panelin etkinleştirme kodu henüz botta kaydedilmedi.

**Ne yapmalı:** Etkinleştirme kodunu [@Tunnelsazbot](https://t.me/Tunnelsazbot) botunda gönderin ve ardından “Lisansı otomatik al” düğmesine yeniden basın.

**Düzeldiğini nereden anlarsınız:** İleti gider ve plan “Lisans” sayfasında görünür.

## “Lisans otomatik olarak alınamadı.”

**Belirti:** “Lisansı otomatik al” düğmesine bastıktan sonra aynı ileti gelir.

**Neden olur:** Ne panel lisans hizmetine ulaştı ne de sunucularından biri. Genellikle panel sunucusunun dışa internet erişimi kısıtlıdır.

**Ne yapmalı:** Panel sunucusunun internetini test edin ya da sunucularından en az birinin “Bağlı” olduğundan ve özgür internete erişebildiğinden emin olun. Hatanın ayrıntısı panel günlüğündedir:

```sh
sudo tunnelsaz-panel logs
```

**Düzeldiğini nereden anlarsınız:** “Lisansı otomatik al” hatasız biter.

## “Panel bir süredir lisans hizmetine bağlanamadı.”

**Belirti:** “Lisans” sayfası şöyle der: “Panel bir süredir lisans hizmetine bağlanamadı. ... tarihine kadar bağlanmazsa ücretli tüneller ... durdurulur.”

**Neden olur:** Çevrimiçi doğrulama birkaç saatte bir yenilenir ve bu kez yenilenmedi; çünkü panel ve sunucuları lisans hizmetine ulaşamadı. Henüz hiçbir şey durdurulmadı.

**Ne yapmalı:** İletide yazan süre dolmadan panelin ya da sunucularından birinin internet bağlantısını düzeltin. Hiçbir yol yoksa [elle istek](../../license/#lisans-hizmetine-hiçbir-yol-olmadığında) gönderin.

**Düzeldiğini nereden anlarsınız:** İleti gider ve “Çevrimiçi doğrulama bitişi” yeni bir tarih gösterir.

## “Ücretli tüneller bağlantı kurulana kadar durduruldu.”

**Belirti:** “Lisans” sayfası bunu söyler ve ücretli özelliği olan tüneller “Durduruldu” durumundadır.

**Neden olur:** Çevrimiçi doğrulamanın süresi doldu ve yenilenmedi. Hiçbir şey silinmedi. Yeni doğrulama gelene kadar ücretli tünel ya da özellik oluşturulmaz veya değiştirilmez.

**Ne yapmalı:** Yukarıdaki bölümde olduğu gibi panelin ya da sunucularından birinin lisans hizmetine bağlantısını düzeltin, veya [elle istek](../../license/#lisans-hizmetine-hiçbir-yol-olmadığında) gönderin.

**Düzeldiğini nereden anlarsınız:** İleti gider ve ücretli tüneller kendiliğinden yeniden “Etkin” olur.

## Yeniden başlatmadan sonra bir sunucunun ücretli tünelleri açılmıyor

**Belirti:** Bir sunucu yeniden başlatıldıktan sonra ücretsiz tünelleri açık, ücretli tünelleri kapalıdır.

**Neden olur:** Yeniden başlatmadan sonra o sunucunun düğümü yeni bir çevrimiçi doğrulama bekler ve bu doğrulamayı yalnızca panel üzerinden alır.

**Ne yapmalı:** Panelin açık olduğundan, o sunucunun “Sunucular” sayfasında “Bağlı” olduğundan ve panelin lisans hizmetine ulaştığından emin olun. Sunucuda “Erişilemiyor” durumu varsa [sunucu ve düğüm](../servers/#sunucuda-erişilemiyor-durumu-var) bölümüne bakın.

**Düzeldiğini nereden anlarsınız:** Sunucu “Bağlı” olduktan birkaç saniye sonra ücretli tünelleri “Etkin” olur.

## “Bu lisans şu anda panelin başka bir kurulumunda etkin…”

**Belirti:** “Lisans” sayfasında bu ileti vardır.

**Neden olur:** Aynı panel başka bir yerde de açıktır; örneğin yedeğini başka bir sunucuda geri yüklediniz ve önceki sunucu hâlâ açık. Her lisans her an yalnızca bir panelde çalışır.

**Ne yapmalı:** [Bir anda tek panel](../../license/#her-anda-tek-panel) bölümüne bakın ve botta tutmak istediğiniz paneli seçin. Diğer paneli kapatın.

**Düzeldiğini nereden anlarsınız:** İleti, tuttuğunuz panelden kalkar.

## “Bu panelin lisansı bot üzerinden başka bir panele aktarıldı.”

**Belirti:** “Lisans” sayfasında bu ileti vardır.

**Neden olur:** Lisansı siz ya da sizin Telegram hesabınızla biri bot üzerinden başka bir panele aktardı.

**Ne yapmalı:** Kendiniz aktardıysanız yapacak bir şey yok. Aktarmadıysanız botta “Destek” düğmesine basın ve durumu anlatın.

**Düzeldiğini nereden anlarsınız:** Destek durumu sizin için açıklar.

## “Bu lisans başka bir panel kurulumuna ait.”

**Belirti:** Lisans metnini elle girdiniz ve bu ileti geldi.

**Neden olur:** Lisans metni bu panele ait değil. Genellikle paneli yeniden kurduğunuz için yeni panelin başka bir etkinleştirme kodu olduğundan.

**Ne yapmalı:** Botta lisansı yeni panele aktarın: “Panellerim” bölümünde önceki paneli açın ve “Taşıma yöntemi” düğmesine basın.

**Düzeldiğini nereden anlarsınız:** Yeni panelde “Lisansı otomatik al” lisansı alır.

## “Lisansın başlangıç zamanı henüz gelmedi…”

**Belirti:** “Lisans” sayfasında bu ileti vardır: “Lisansın başlangıç zamanı henüz gelmedi. Otomatik almayı yeniden deneyin ve sorun sürerse desteğe yazın.” Lisansı kaydederken de “Lisans henüz geçerli değil…” iletisi gelebilir.

**Neden olur:** Panel, lisansın başlangıç zamanını lisans hizmetinin imzaladığı zamanla karşılaştırır ve bu ikisi birbirini tutmaz.

**Ne yapmalı:** “Lisansı otomatik al” düğmesine yeniden basın. İleti kalırsa desteğe yazın.

**Düzeldiğini nereden anlarsınız:** İleti gider.

## “Bu yanıt, panelin son açılışından beri oluşturduğu bir isteğe ait değil…”

**Belirti:** Elle isteğin yanıtını panele girdiniz ve bu ileti geldi.

**Neden olur:** Panel, istek metnini oluşturduktan sonra yeniden başlatıldı ya da girdiğiniz yanıt daha eski bir isteğe ait.

**Ne yapmalı:** Yeni bir istek metni oluşturun ve botta yeniden gönderin. Yeni yanıtı girin.

**Düzeldiğini nereden anlarsınız:** Panel yanıtı kabul eder ve “Çevrimiçi doğrulama bitişi” yeni bir tarih gösterir.

## “Yenileme kodu bu panel için geçerli değil.”

**Belirti:** Yenileme kodunu girdiniz ve bu ileti geldi.

**Neden olur:** Kod eksik kopyalandı ya da başka bir panel için düzenlendi.

**Ne yapmalı:** Kodu yeniden ve tam olarak kopyalayın ve bu panel için düzenlendiğinden emin olun.

**Düzeldiğini nereden anlarsınız:** Panel kodu kabul eder.

## “Bu özellik geçerli plana dahil değil.” ya da “Geçerli planın izin verilen sınırına ulaştınız.”

**Belirti:** Panelde bir şey oluştururken ya da değiştirirken bu iki iletiden biri gelir.

**Neden olur:** Yapmak istediğiniz iş ücretli bir özelliktir ya da geçerli planın sınırını aşar. Örneğin ücretsiz planın bir hizmeti vardır.

**Ne yapmalı:** [Planlar](../../plans/) bölümüne bakın ve gerekiyorsa planı yükseltin.

**Düzeldiğini nereden anlarsınız:** Yükseltmeden sonra aynı iş ileti olmadan yapılır.

## Sonraki adım

Sorun çözülmezse [yardım alma](../#yardım-alma) bölümünden başlayın.
