---
title: Ağ ve erişim ayarları
description: Panelin adresini, portunu ve sertifikasını ayarlayın ve her bağlantının hangi sunucudan başladığını bilin.
---

Bu sayfa, panelin portunu, yolunu ve HTTPS sertifikasını nasıl değiştireceğinizi ve sunucular arasındaki her bağlantının nereden başladığını anlatır. Kılavuzun sabit örneğinde panel sunucusu aynı zamanda İran sunucusudur.

## Panel adresini ya da HTTPS’yi değiştirme

Sahip hesabıyla giriş yapın. Portu değiştiriyorsanız yeni port panel sunucusunda boş olmalı ve tarayıcınız ona erişebilmelidir.

1. “Yapılandırma” sayfasını açın.
1. “Panel ayarları” sekmesine gidin.
1. “Panel ayarlarını değiştir” düğmesine basın.
1. Değiştirmek istediğiniz seçeneği değiştirin. Aşağıdaki tablo her seçeneğin ne istediğini söyler.
1. “Değişikliği gözden geçir” düğmesine basın.
1. Önizleme adresini görün. Değiştiyse “Adresi kopyala” düğmesine basın ve onu saklayın.
1. “Uygula ve paneli yeniden başlat” düğmesine basın.

| Seçenek | Ne yazıyorsunuz? |
| --- | --- |
| “Gizli yol” | Panel adresinin son bölümü. “Rastgele yol” ile panel kendisi bir yol oluşturur. |
| “Panel portu” | Tarayıcının panele bağlandığı port. |
| “HTTPS sertifikası” | “Panelin kendi sertifikası” ya da “Kendi sertifika dosyalarım”. İkinci durumda sertifika dosyasının ve özel anahtar dosyasının tam yolunu panel sunucusunun kendisine yazın. |

:::tip[Panel adresi hangi parçalardan oluşur?]
Panel adresi şu biçimdedir: `https://IP_IR:PORT/PATH/`. `IP_IR` İran sunucusunun adresidir, `PORT` “Panel portu” ve `PATH` “Gizli yol”dur. Panel portu `8443` ve gizli yol `my-secret-path` ise adres `https://IP_IR:8443/my-secret-path/` olur; burada `IP_IR` sizin İran sunucunuzun IP adresidir. Gizli yol olmadan panel giriş sayfası yerine `404` gösterir; kapısının anahtarını yalnızca sahibinin bildiği bir ev gibi.

HTTPS sertifikası da panelin kimlik kartıdır. Tarayıcı onunla, gerçekten panelin kendisiyle konuştuğundan emin olur ve arada kimse söylenenleri okuyamaz.
:::

### Panel HTTPS’si

“Panelin kendi sertifikası” seçeneğini seçerseniz panel kendinden imzalı bir sertifika oluşturur. Tarayıcı sertifika uyarısı verdiğinde giriş yapmadan önce sertifika parmak izini güvendiğiniz bir yoldan doğrulayın.

Kendi sertifikanızı kullanıyorsanız “Sertifika dosyasının yolu”, sunucudaki tam sertifika zinciri dosyasına işaret etmelidir. “Özel anahtar dosyasının yolu” alanına yalnızca dosyanın yolunu yazın. Geçerli sertifikanın durumunu panel sunucusunda şöyle görün.

```sh
sudo tunnelsaz-panel tls show
```

### Sonucu kontrol etme

Panel açıldıktan sonra yeni adresi tarayıcıda açın ve giriş yapın. Tüneller düğümlerde çalışır ve panelin yeniden başlaması sırasında da çalışmaya devam eder.

Yeni adres açılmazsa adresin sonundaki portu ve yolu kontrol edin. Panel yeni ayarlarla açılmazsa önceki ayarlar geri döner. Geçerli durumu ve adresi sunucuda şöyle görün.

```sh
sudo tunnelsaz-panel status
sudo tunnelsaz-panel path show
```

## Bağlantılar ve portlar

| Bağlantı | Nereden nereye? | Hangi portu kontrol edin? |
| --- | --- | --- |
| Paneli açma | Tarayıcıdan panel sunucusuna | Panelin HTTPS portu |
| Sunucu yönetimi | Panel sunucusundan her sunucunun düğümüne | “Düğüm portu”, varsayılan `28443/tcp` |
| Tüneli kurma | Doğrudan tünelde kaynak sunucudan varış sunucusuna. Ters tünelde varış sunucusundan kaynak sunucusuna. | Kontrol portu ve protokolü |
| Kullanıcının hizmete erişmesi | Kullanıcıdan kaynak sunucuya, ardından varış sunucusundan hedef adrese | Giriş portu ve hedef port |

Panel sunuculardan birine ulaşamıyorsa “Düğüm portu”nu panel sunucusundan kontrol edin. Kullanıcı hizmete ulaşamıyorsa kullanıcı tarafından deneyin. [Bağlantı sorun giderme](../troubleshooting/) iki durumu da açıklar.

## Yapılandırmanın diğer bölümleri

- “Telegram bildirimi” bölümünde panel iletilerini kendi botunuza gönderebilirsiniz. [Telegram bildirimi](../telegram-alerts/) bölümüne bakın.
- “Güncelleme, yedek ve saat” panel sürüm bilgisini ve yedek ayarlarını gösterir. [Yedekleme ve güncelleme](../maintenance/) bölümüne bakın.
- İş arkadaşı hesabı oluşturmak ve izinleri değiştirmek için [panel yöneticileri yönetimi](../panel-admins/) bölümüne bakın.
- “Güncelleme, yedek ve saat” sekmesindeki “Saat dilimi ve takvim” bölümünden panelin bütün tarihlerde kullanacağı saat dilimini ve takvimi (Celali ya da miladi) seçin. İstatistiklerde günün ve ayın başlangıcı ile kullanımın dönemsel sıfırlanması da buna uyar. “Otomatik” seçiliyken Farsça panel Celali, diğer diller miladi takvim kullanır.

## Sonraki adım

Panelin görünümünü ve kendi parolanızı [görünüm ve hesap](../account/) bölümünde ayarlayın.
