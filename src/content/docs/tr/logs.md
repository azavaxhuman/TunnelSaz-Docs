---
title: Günlükler ve destek paketi
description: Panelin, her sunucunun düğümünün ve her tünelin günlüğünü panelin kendisinden okuyun ve destek için bir paket oluşturun.
---

Günlük (log), her programın işlerini ve hatalarını satır satır, her birinin saatiyle yazdığı bir defterdir. Bir şey çalışmadığında nedeni genellikle günlükte yazılıdır. Bu sayfa, her bölümün günlüğünü panelde nerede göreceğinizi, önemli satırları nasıl bulacağınızı ve destek için nasıl bir paket oluşturacağınızı anlatır.

## “Günlükler” sayfası

“Günlükler” menüsünde önce “Kaynak” seçeneğini seçin:

- **“Panel”:** Panel programının kendi günlüğü. Giriş, yedek, güncelleme ya da Telegram bildirimi sorunları için.
- **Bir sunucu:** Sonra “Sunucu günlük kaynağı” bölümünde “Düğüm programı”nı (panele bağlantı, düğüm güncellemesi, tünel sağlığı ve geçişler) ya da “Tünel”i (aynı sunucuda o tünelin motorunun çıktısı) seçin.

Günlükler hiçbir yerde saklanmaz ve aynı anda sunucudan okunur. Bu yüzden şu anda panele bağlı olmayan sunucunun günlüğü görünmez ve panel “Bu sunucuya şu anda erişilemiyor” der. Bu durumda günlüğü sunucunun kendisinde okuyun ([her iki sunucunun günlüğüne bakma](../troubleshooting/#i̇ki-sunucunun-günlüğüne-bakma)).

## Önemli satırı bulma

- **“Satırlar”:** Günlüğün son kaç satırının geleceği: 200, 500, 1000 ya da 2000.
- **“Zaman aralığı”:** “Son 15 dakika”dan “Son 24 saat”e ya da “Saklanan tüm kayıtlar”.
- **“Kayıt filtresi”:** “Tümü” durumunda tüm satırlar görünür. “Hata”, “Uyarı”, “Bilgi” ve “Hata ayıklama” düzeylerinden birine basınca yalnızca o düzey kalır; sonra diğer düzeyleri de işaretleyebilirsiniz. Örneğin “Hata” ve ardından “Uyarı”, normal satırların çoğunu ayıklar.
- **“Ara”:** `error` gibi bir sözcük, bir hizmetin adı ya da bir port numarası yazın. Arama yalnızca şu anda yüklenmiş satırlarda yapılır.

Günlük canlıdır ve yeni satırlar kendiliğinden eklenir. Bir satırı sakin sakin okumak istiyorsanız “Duraklat” düğmesine basın. Bu süre içinde gelen satırlar tutulur ve “Sürdür” ile gösterilir. “Metni indir”, aynı satırları tek bir metin dosyası olarak indirir.

Her tünelin günlüğünü “Tüneller” sayfasında o tünelin kartından da görebilirsiniz (“Günlükler” düğmesi). Orada “Kaynak sunucu” ile “Varış sunucusu” arasında geçiş yaparsınız. Her iki tarafın günlüğünü de okuyun, çünkü hata genellikle yalnızca tek tarafta görünür.

:::note[“Görüntüleyici” rolündeki yönetici]
Rolü “Görüntüleyici” olan yönetici günlükleri yalnızca panel sahibi onun için “Günlükleri görüntüleyebilir” seçeneğini açtıysa görür ([yöneticiler](../panel-admins/)). Yoksa sayfa “Rolünüz Görüntüleyici” der.
:::

## Destek paketi

Destek sorunu bulmak için günlük dosyası isterse günlükleri tek tek toplamanız gerekmez. “Günlükler” sayfasının altında “Destek paketi” bölümü vardır:

1. Destek istediyse “Sunucu adreslerini dahil et” seçeneğini açın. Normalde adres ve alan adı yerine sunucunun adı yazılır.
1. “Destek paketini oluştur ve indir” düğmesine basın. Sıkıştırılmış bir dosya (zip) indirilir.
1. Bu dosyayı [@Tunnelsazbot](https://t.me/Tunnelsazbot) botuna “Destek” ile gönderin.

Bu paket sürümleri, sunucuların ve hizmetlerin durumunu ve son günlükleri içerir. İçinde token, anahtar, parola, psk ve yapılandırma bağlantısı yoktur ve panel onu kendisi hiçbir yere göndermez. Panel paketi 20 megabaytın altında tutar; bu yüzden genellikle botta gönderilebilir. Panel, sunucu günlükleri olmadan bile paketin 20 megabaytı geçtiğini söylerse aynı şeyi botta desteğe yazın. Bu paketi yalnızca panel sahibi oluşturabilir.

## Sonraki adım

Panel iletisinden sorunun nerede olduğunu anlamak için [sorun giderme](../troubleshooting/) bölümüne bakın.
