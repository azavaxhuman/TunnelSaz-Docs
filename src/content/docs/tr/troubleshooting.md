---
title: Sorun giderme
description: Önce hangi bölümün bozuk olduğunu anlayın, sonra o sorunun sayfasına gidin.
---

Bu sayfa, sorunun hangi bölümden olduğunu anlamanıza yardım eder: sunucular, tünel, yedek rota ve yük dengeleme, kurulum, panele giriş ya da lisans. Bu grubun her sayfasında her sorun için dört bölüm vardır: belirti, neden olur, ne yapmalı ve düzeldiğini nereden anlarsınız.

## Nereden başlamalı?

| Ne görüyorsunuz? | Sayfa |
| --- | --- |
| “Sunucular” sayfasında bir sunucu “Erişilemiyor”, “Düğüm hizmeti kapalı” ya da “Yeniden bağlanmalı” durumunda; ya da düğüm kurulum komutu hata veriyor | [Sunucu ve düğüm](./servers/) |
| Tünel “Başlatılıyor”, “Hata”, “Port kullanımda”, “Bağlantı kesildi” ya da “Hedef adrese erişilemiyor” durumunda; ya da tünel sağlıklı ama kullanıcı bağlanamıyor | [Tünel](./tunnels/) |
| Hizmet sürekli tüneller arasında gidip geliyor, geçiş “Geri alındı” ya da bir tünel yük dengelemenin dışında kalmış | [Yedek ve yük dengeleme](./failover/) |
| `get.sh`, `install.sh`, panel ya da düğüm güncellemesi imza veya indirme hatası veriyor | [Kurulum ve güncelleme](./install/) |
| Panel sayfası açılmıyor ya da giriş yapamıyorsunuz | [Panele giriş](./login/) |
| Bir tünel çalışmıyor ve “Lisans” sayfasında uyarı var | [Lisans](./license/) |

:::tip[Bir sunucunun diğer sunucunun portuna ulaştığını nasıl anlarım?]
Bu sayfalarda bu komutu çok kullanırız. Bağlantıyı başlatan sunucuda çalıştırın. `IP_KHAREJ` yerine karşı sunucunun IP adresini, `28443` yerine ölçmek istediğiniz portu yazın.

```sh
nc -vz -w 5 IP_KHAREJ 28443
```

Çıktıda `succeeded` ya da `open` görürseniz yol açıktır. `timed out` yolda bir şeyin bağlantıyı engellediği anlamına gelir: güvenlik duvarı ya da filtre. `refused` sunucuya ulaştığınız ama o portun arkasında bir program olmadığı anlamına gelir. `nc` kurulu değilse önce `sudo apt install netcat-openbsd` çalıştırın. Bu komut yalnızca TCP’yi ölçer ve UDP portu için güvenilir yanıt vermez.
:::

## İki sunucunun günlüğüne bakma

Günlük, her programın işlerini ve hatalarını yazdığı defterdir. “Tüneller” sayfasında hizmetin ayrıntılarını açın ve tünel kartında “Günlükler” düğmesine basın, ya da her bölümün günlüğünü “Günlükler” menüsünde görün ([günlükler ve destek paketi](../logs/)). Kaynak sunucunun günlüğü ile varış sunucusunun günlüğü ayrıdır ve ikisini de okuyun, çünkü hata genellikle yalnızca bir tarafta görünür. Hatanın zamanını panelde gördüğünüz iletinin yanına not edin.

Her sunucunun düğüm günlüğüne aynı sunucuda bu komutla bakın:

```sh
sudo tunnelsaz-node logs -n 50
```

Çıktıyı ya da bir fotoğrafı birine göndermeniz gerekiyorsa göndermeden önce parolaları, token’ları, IP adreslerini ve müşteri bilgilerini kapatın.

## Yardım alma

Sorun çözülmezse [@Tunnelsazbot](https://t.me/Tunnelsazbot) botunda “Destek” düğmesine basın ve sorunu yazın. En fazla 20 megabaytlık bir fotoğraf ya da dosya da gönderebilirsiniz. Destek günlük dosyası isterse panel sahibi “Günlükler” sayfasında sürümleri, sunucuların ve hizmetlerin durumunu ve son günlükleri içeren bir destek paketi oluşturur. Panel paketi 20 megabaytın altında tutar; bu yüzden genellikle bu yolla gönderilir. Panel, paket sunucu günlükleri olmadan bile 20 megabaytı aştı derse bunu botta desteğe yazın.

## Sonraki adım

Bağlantı kuruluyor ama hız ya da kararlılık sorunluysa [hız ve kararlılık ölçümü](../performance/) bölümüne bakın.
