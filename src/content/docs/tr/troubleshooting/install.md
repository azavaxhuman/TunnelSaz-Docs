---
title: Kurulum ve güncelleme
description: get.sh ve install.sh hataları, takılan indirme, imza hatası ve yarım kalan panel ya da düğüm güncellemesi.
sidebar:
  order: 4
---

TunnelSaz’ın tüm kurulum betikleri kurulumdan önce sürüm imzasını doğrular ve bir şey yanlışsa hiçbir şey kurmaz. İletileri İngilizcedir ve `error:` ile başlar. İçinde `nothing was installed` geçen her ileti, sunucuya dokunulmadığı anlamına gelir; sorunu düzelttikten sonra aynı komutu yeniden çalıştırabilirsiniz.

## Çevrimiçi kurulum (`get.sh`) hata veriyor

**Belirti:** Panelin çevrimiçi kurulum komutu `error: …; nothing was installed` ile bitiyor.

**Neden olur ve ne yapmalı:**

| Gördüğünüz ileti | Anlamı | Ne yapmalı |
| --- | --- | --- |
| `run get.sh as root` | Komutu normal kullanıcıyla çalıştırdınız. | Önce `sudo -i` yazın, sonra komutu yeniden çalıştırın. `sudo`, bu tek satırlık komutun önünde çalışmaz. |
| `curl is required (apt install curl)` ya da aynısı `tar`, `sha256sum` ve `openssl` için | Gerekli programlardan biri sunucuda yok. | Parantez içinde yazan komutu çalıştırın, örneğin `apt install openssl`. `sha256sum` için iletinin kendisi `apt install coreutils` der. |
| `TunnelSaz is published for amd64 and arm64 only` | Sunucunun işlemcisi başka türdendir. | `x86_64` ya da `aarch64` işlemcili bir sunucu alın. |
| `SHA256SUMS is not signed by the TunnelSaz release key` | İndirilen liste TunnelSaz’ın resmi imzasını taşımıyor. | Hiçbir şey kurulmadı. Komutu [panel kurulumu](../../install-panel/) bölümünden yeniden kopyalayın. Yine olursa [çevrimdışı kurulumu](../../install-panel/#çevrimdışı-kurulum) kullanın ve durumu desteğe bildirin. |
| `… does not match its signed SHA-256` | Paket dosyası eksik ya da değiştirilmiş olarak geldi. | Komutu yeniden çalıştırın. İndirme baştan başlar. |
| `… could not be downloaded (curl exit … after … tries, … bytes kept)` | İndirme arka arkaya birkaç kez ilerlemedi. | [İndirme takılıyor](#i̇ndirme-takılıyor) bölümüne bakın. |
| `the release has no linux-amd64 panel bundle` | Bulunan sürümde bu tür sunucu için paket yok. | Birkaç dakika sonra yeniden deneyin. Belki sürüm henüz tam olarak yayına çıkmamıştır. |

**Düzeldiğini nereden anlarsınız:** Çıktının sonunda kurulum betiği panelin adresini yazar. [Panel kurulumu](../../install-panel/) bölümüne bakın.

## İndirme takılıyor

**Belirti:** `get.sh` çıktısında bu satır birkaç kez gelir:

```text
The download of tunnelsaz-panel-….tar.gz stopped at … bytes (curl exit 28); resuming...
```

Belki sonunda `could not be downloaded` ile biter.

**Neden olur:** Sunucunun GitHub’a bağlantısı yavaştır ya da iş ortasında kopar. İran sunucularında bu sık görülür. `get.sh`, hız 30 saniye boyunca saniyede 16 kilobaytın altında kalırsa indirmeyi kaldığı yerden yeniden başlatır. Arka arkaya 5 kez hiçbir şey eklenmezse durur.

**Ne yapmalı:**

1. `resuming...` satırı geliyor ama `bytes` sayısı her seferinde artıyorsa bekleyin. İndirme ilerliyordur.
1. Bitti ve hata verdiyse komutu bir kez daha çalıştırın. Yeniden çalıştırmanın indirmeyi baştan başlattığını unutmayın.
1. Sunucu GitHub’a hiç ulaşamıyorsa [çevrimdışı kurulumu](../../install-panel/#çevrimdışı-kurulum) izleyin: dosyaları kendi bilgisayarınıza indirin ve sunucuya gönderin.

**Düzeldiğini nereden anlarsınız:** `Downloaded tunnelsaz-panel-….tar.gz: … in … s.` gibi bir satır gelir ve kurulum devam eder.

## `install.sh` hata veriyor

**Belirti:** Panelin kurulumu ya da güncellemesi şu iletilerden biriyle durur.

**Neden olur ve ne yapmalı:**

| Gördüğünüz ileti | Anlamı | Ne yapmalı |
| --- | --- | --- |
| `error: systemd is required but is not running on this server` | Sunucuda `systemd` yok. Ucuz container sunucuları böyledir. | Normal bir sunucuya (VPS) Ubuntu 22.04 ya da daha yenisini, veya Debian 12 ya da daha yenisini kurun. |
| `error: glibc … is too old; TunnelSaz needs … or newer (Ubuntu 22.04+, Debian 12+)` | Sunucunun işletim sistemi eski. | İşletim sistemini Ubuntu 22.04 ya da Debian 12 veya daha yenisine yükseltin. |
| `error: less than … MB free for …` | Sunucunun diskinde yer yok. | `df -h /` ile ne kadar yer kaldığına bakın ve kullanılmayan büyük dosyaları silin. |
| `error: the bundle is damaged or incomplete; copy the archive to the server again and extract it anew` | Elle sunucuya gönderdiğiniz paket eksik. | Paketi yeniden gönderin ve baştan açın. |
| `error: port … for the … is in use; choose another one` | Başka bir program panelin ya da düğümün ihtiyaç duyduğu portu kullanıyor. | `sudo ss -ltnp` ile hangi program olduğuna bakın. Onu kapatın ya da kurulum betiğine başka bir port verin. [Panel kurulumu](../../install-panel/) port seçeneklerini anlatır. |
| `error: … is installed and … is older; pass --allow-downgrade to install it anyway` | Yeni bir sürümün üzerine daha eski bir sürüm kurmak istiyorsunuz. | Bunu bilerek yapıyorsanız `./install.sh --allow-downgrade` komutunu çalıştırın. Yoksa yeni paketi alın. |

**Düzeldiğini nereden anlarsınız:** Kurulum sona kadar gider ve `sudo tunnelsaz-panel status` çıktısında `Panel:` satırı `active` sözcüğünü gösterir.

## Panel güncellemeden sonra açılmadı

**Belirti:** `install.sh` güncellemede şunları yazar:

```text
warning: the upgrade to … failed; going back to …
error: rolled back to … with the database as it was before the upgrade
```

**Neden olur:** Yeni sürüm bu sunucuda açılmadı. Kurulum betiği önceki sürümü, güncellemeden önceki veritabanıyla birlikte geri getirdi. Yani panel şu anda eskisi gibi çalışıyor ve hiçbir şey kaybolmadı.

**Ne yapmalı:** Panel günlüğüne bakın ve çıktıyı [desteğe](../#yardım-alma) gönderin:

```sh
sudo journalctl -u tunnelsaz-panel -n 100
```

Yanıt gelene kadar önceki sürümle çalışın.

**Düzeldiğini nereden anlarsınız:** `sudo tunnelsaz-panel status` çıktısında `Panel:` satırı `active` sözcüğünü ve aynı önceki sürümü gösterir, panel tarayıcıda açılır.

## Panelin çevrimdışı güncellemesinde imza hatası

**Belirti:** `sudo tunnelsaz-panel update …` şunlardan birini yazar:

```text
error: the signature of SHA256SUMS does not verify with the TunnelSaz release key
error: tunnelsaz-panel-….tar.gz is not the file that was signed
```

**Neden olur:** Birincisinde `SHA256SUMS` ile `SHA256SUMS.sig` birbirini tutmuyor ya da biri başka bir sürümden geliyor. İkincisinde paket, imzalı listeyle uyuşmuyor: ya eksik aktarılmış ya da başka bir sürümden geliyor.

**Ne yapmalı:** Üç dosyayı, yani paketi, `SHA256SUMS` ve `SHA256SUMS.sig` dosyalarını aynı sürümden yeniden alın ve birlikte sunucunun `/root` klasörüne gönderin. Göndermeden önce bunları kendi bilgisayarınızda [imza kontrolü](../../install-panel/#çevrimdışı-kurulum) ile doğrulayabilirsiniz.

`the update failed; install.sh said why above` iletisi geldiyse asıl hata birkaç satır yukarıdadır. Onu [“`install.sh` hata veriyor”](#installsh-hata-veriyor) tablosunda bulun.

**Düzeldiğini nereden anlarsınız:** Güncelleme sona kadar gider ve `sudo tunnelsaz-panel status` çıktısında `Panel:` satırı yeni sürümü gösterir.

## Düğüm güncellemesi geri alındı ya da yarım kaldı

**Belirti:** Sunucu sayfasındaki “Düğüm güncellemesi” kartında şunlardan biri yazar:

- “... sürümü açılmadı ve düğüm kendi kendine ... sürümüne geri döndü.”
- “... güncellemesi yarım kaldı. Düğüm ... ile çalışıyor.”
- “Güncelleme için düğümün bağlı olması gerekir.”

**Neden olur:** İlk ileti, düğümün yeni sürümü çalıştırdığı ama 90 saniye içinde açılmadığı ve bu yüzden kendi kendine önceki sürüme döndüğü anlamına gelir. İkinci ileti, düğümün yeni dosyayı eski dosyanın yerine koyamadığı anlamına gelir; örneğin gönderilen dosya bu arada değişmişse ya da diskte yer yoksa hiçbir şeyi değiştirmemiştir. İki durumda da düğüm yazılı olan sürümle çalışır ve panele bağlantısı yerindedir. Üçüncü ileti, panelin şu anda bu sunucuya ulaşamadığı anlamına gelir.

**Ne yapmalı:**

1. Üçüncü ileti için önce [sunucuda “Erişilemiyor” durumu var](../servers/#sunucuda-erişilemiyor-durumu-var) bölümüne bakın.
1. İlk iki ileti için aynı sunucuda düğüm günlüğüne bakın:

   ```sh
   sudo tunnelsaz-node logs -n 100
   ```

1. Güncellemeyi bir kez daha çalıştırın. Yine geri dönerse günlük çıktısını desteğe gönderin.

**Düzeldiğini nereden anlarsınız:** “Düğüm güncellemesi” kartı “Düğüm ... sürümüne güncellendi” der.

## Düğüm kurulum komutu hata veriyor

Düğüm kurulum komutunun hataları, geçersiz imza ya da düğüm dosyasının GitHub’dan indirilememesi gibi, [sunucu ve düğüm](../servers/#düğüm-kurulum-komutu-hata-veriyor) bölümünde verilmiştir.

## Sonraki adım

Kurulum bittiyse ama panel tarayıcıda açılmıyorsa [panele giriş](../login/) bölümüne bakın.
