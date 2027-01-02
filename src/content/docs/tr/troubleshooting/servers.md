---
title: Sunucu ve düğüm
description: “Erişilemiyor”, “Düğüm hizmeti kapalı” ya da “Yeniden bağlanmalı” durumundaki sunucu, hata veren kurulum komutu ve yeniden başlatmadan sonra açılmayan düğüm.
sidebar:
  order: 1
---

Her sunucunun durumunu “Sunucular” sayfasında görürsünüz. Bu durum, panelin o sunucunun düğümüne ulaşıp ulaşmadığını gösterir. Panelin düğüme bağlandığını, tersinin olmadığını ve tünellerin panelsiz de çalıştığını unutmayın. Yani panelde bağlantısı kesilmiş görünen bir sunucu, genellikle tünellerini hâlâ açık tutuyordur. Düğümün ne olduğunu bilmiyorsanız önce [düğüm nedir?](../../what-is-a-node/) bölümünü okuyun.

## Sunucuda “Erişilemiyor” durumu var

**Belirti:** “Sunucular” sayfasında sunucunun yanında “Erişilemiyor” yazar ve açıklaması şudur: “Sunucuya erişilemiyor (ağ filtresi ya da sunucunun kapalı olması). Tüneller muhtemelen hâlâ çalışıyordur.”

**Neden olur:**

1. Panel sunucusunun bu sunucunun düğüm portuna giden yolu kapalıdır. Genellikle aynı sunucunun güvenlik duvarı düğüm portunu kapatmıştır ya da iki ülke arasındaki filtre önünü kesmiştir.
1. Sunucu kapalıdır ya da interneti kesilmiştir.
1. Panelde sunucu adresi yanlıştır ya da sunucunun IP adresi değişmiştir.

**Ne yapmalı:**

1. Panel sunucusunda bu komutu çalıştırın. `IP_KHAREJ` yerine bu sunucunun adresini, `28443` yerine düğüm portunu yazın. Düğüm portu panelde o sunucunun sayfasında yazar.

   ```sh
   nc -vz -w 5 IP_KHAREJ 28443
   ```

   `succeeded` görürseniz yol açıktır. Panel her 10 saniyede bir sunucuları kontrol eder ve kendisi yeniden bağlanır. `timed out` görürseniz 2. adıma geçin. `refused` görürseniz sunucu açıktır ama düğüm o portta değildir. 3. adıma bakın.

1. Sunucunun kendisine girin ve güvenlik duvarını kontrol edin:

   ```sh
   sudo tunnelsaz-node firewall
   ```

   `port 28443/tcp (node API) is not open in ufw` gibi bir satır gelirse satırın sonunda yazılı komutu çalıştırın, örneğin:

   ```sh
   sudo ufw allow 28443/tcp
   ```

   Düğüm portunu herkese açmanın sakıncası yoktur; çünkü düğüm yalnızca kendi sertifikasına sahip panelle konuşur. Sunucunun güvenlik duvarı barındırma şirketinin panelindeyse bu portu orada açın.

1. Aynı sunucuda düğümün açık olduğuna bakın:

   ```sh
   sudo tunnelsaz-node status
   ```

   `Node:` satırı `active` olmalı ve `API port:` panelde yazılı olan port olmalıdır. `active` değilse [“Düğüm hizmeti kapalı”](#sunucuda-düğüm-hizmeti-kapalı-durumu-var) bölümüne bakın.

1. Sunucu kendi içinden de internete ulaşamıyorsa ya da `ssh` ile hiç giremiyorsanız barındırma şirketinin panelinden sunucuyu açın ya da yeniden başlatın.

1. Sunucunun IP adresi değiştiyse panelde aynı sunucunun “Düzenle” düğmesine basın ve yeni adresi yazın.

**Düzeldiğini nereden anlarsınız:** Yaklaşık 10 saniye sonra sunucunun durumu “Sunucular” sayfasında “Bağlı” olur. Olmazsa sayfayı yenileyin.

:::note[Sunucuya doğrudan yol kapalıysa]
İki ülke arasındaki filtre panel sunucusunun düğüm portuna doğrudan ulaşmasına izin vermiyorsa panel o sunucuya bir proxy ya da bir yapılandırma üzerinden ulaşabilir. Bu ayar aynı sunucunun “Düzenle” penceresinde, “Panel bağlantısı için proxy” altındadır. Bu proxy çalışmazsa sunucunun durumu “Proxy hatası” olur.
:::

## Sunucuda “Düğüm hizmeti kapalı” durumu var

**Belirti:** Sunucunun durumu “Düğüm hizmeti kapalı”dır: “Sunucuya erişilebiliyor ancak düğüm hizmeti kapalı. Tüneller hâlâ çalışıyor olabilir.”

**Neden olur:** Sunucu açıktır ve panel ona ulaşır, ama düğüm programı çalışmaz. Genellikle biri onu durdurmuştur ya da bir hatadan sonra açılmamıştır.

**Ne yapmalı:** Aynı sunucuda düğümü açın ve günlüğüne bakın:

```sh
sudo systemctl enable --now tunnelsaz-node
sudo tunnelsaz-node logs -n 50
```

Günlükte tekrar tekrar yinelenen `error` içeren bir hata görürseniz onu [desteğe](../#yardım-alma) gönderin.

**Düzeldiğini nereden anlarsınız:** `sudo tunnelsaz-node status` çıktısında `Node:` satırı `active` der ve yaklaşık 10 saniye sonra sunucu panelde “Bağlı” olur.

## Sunucuda “Yeniden bağlanmalı” durumu var

**Belirti:** Sunucunun durumu “Yeniden bağlanmalı”dır: “Bağlantı kuruldu ama düğüm kimlik doğrulamayı reddetti (örneğin düğüm yeniden kuruldu). Düğümü yeniden bağlayın.”

**Neden olur:**

1. Bu sunucudaki düğüm yeniden kuruldu ve artık bu panelin sertifikasına sahip değil.
1. Paneli yeniden kurdunuz ve önceki panelin yedeğini geri yüklemediniz. Yeni panel, önceki panelin anahtarına sahip değil.
1. Düğüm başka bir panele bağlanmış.

**Ne yapmalı:** Aynı sunucunun sayfasında “Yeniden bağlan” düğmesine basın. Panel `--force` içeren yeni bir kurulum komutu oluşturur. Bu komutu aynı sunucuda çalıştırın ve sonra pencerede “Bağlan” düğmesine basın. Tünellerin ayarları panelde kalır ve panel bağlantıdan sonra onları düğüme yeniden gönderir.

Düğüm başka bir panele bağlıysa bu işlemle o panelin bu sunucuya erişimi kalmaz.

**Düzeldiğini nereden anlarsınız:** Sunucunun durumu “Bağlı” olur ve o sunucunun tünelleri “Tüneller” sayfasında yeni durum alır.

## Sunucuda “Uyumsuz sürüm” durumu var

**Belirti:** Sunucunun durumu “Uyumsuz sürüm”dür: “Düğüm sürümü bu panelle uyumlu değil. Düğüm daha eskiyse onu güncelleyin, daha yeniyse paneli güncelleyin.”

**Neden olur:** Paneli güncellediniz ama bu sunucunun düğümü hâlâ önceki sürümde; ya da tersine, düğümü elle panelden daha yeni bir sürümle güncellediniz.

**Ne yapmalı:** Panel daha yeniyse düğümü aynı sunucunun sayfasından güncelleyin. [Düğümleri güncelleme](../../maintenance/#düğümleri-güncelleme) bölümüne bakın. Düğüm daha yeniyse paneli güncelleyin.

**Düzeldiğini nereden anlarsınız:** Sunucunun durumu “Bağlı” olur.

## Düğüm kurulum komutunun süresi doldu

**Belirti:** Şunlardan birini görürsünüz:

- Panelde kurulum komutunun altında: “Kurulum komutunun süresi doldu. Yeni bir kurulum komutu oluşturun.”
- Sunucu terminalinde kurulum komutunu çalıştırdıktan sonra:

  ```text
  error: the pairing token has expired; create a new install command in the panel
  ```

- Panelde “Bağlan” düğmesine bastıktan sonra: “Eşleştirme token’ının süresi doldu. Yeni bir kurulum komutu oluşturun.”

**Neden olur:** Her kurulum komutunun yalnızca “Kurulum komutunun geçerlilik süresi” boyunca çalışan tek kullanımlık bir parolası vardır. Varsayılanı bir saattir. Komutu daha geç çalıştırırsanız ya da kurulumla “Bağlan” düğmesine basmak arasında bu süre dolarsa parola artık kabul edilmez.

**Ne yapmalı:** “Sunucular” sayfasında ya da aynı sunucunun sayfasında “Yeni kurulum komutu” düğmesine basın. Yeni komutu olduğu gibi kopyalayın ve aynı sunucuda çalıştırın. Sonra beklemeden panelde “Bağlan” düğmesine basın.

**Düzeldiğini nereden anlarsınız:** Terminal sonunda `TunnelSaz node installed and listening on port 28443.` yazar ve “Bağlan” işleminden sonra sunucunun durumu “Bağlı” olur.

## Düğüm kurulum komutu hata veriyor

**Belirti:** Düğüm kurulum komutu terminalde bu hatalardan biriyle biter. `Nothing was installed.` ile biten her hata, sunucuya hiçbir şey kurulmadığı anlamına gelir; sorunu düzelttikten sonra aynı komutu yeniden çalıştırabilirsiniz.

**Neden olur ve ne yapmalı:**

| Gördüğünüz ileti | Anlamı | Ne yapmalı |
| --- | --- | --- |
| `The openssl command is missing on this server.` | İmzayı doğrulamak için `openssl` programı gerekir ve sunucuda yok. | `sudo apt install openssl` yazın ve kurulum komutunu yeniden çalıştırın. |
| `The node package could not be downloaded from GitHub.` | Sunucu GitHub’a ulaşamıyor ya da indirme kesildi. İran sunucularında bu sık görülür. | Aynı komutu yeniden çalıştırın, indirme kaldığı yerden devam eder. Yine olmazsa Dosyayı panelin kendisinden alan “Panel komutu” sekmesini ya da “Çevrimdışı” sekmesini deneyin. [Düğüm kurulumu ve panele bağlantı](../../install-node/) bölümüne bakın. |
| `The node package is damaged or incomplete.` | Paket dosyası eksik ya da bozuk. | Paketi baştan indirmek için komutu yeniden çalıştırın. Çevrimdışı kurulumda paketi sunucuya yeniden gönderin. |
| `The signature of the node file is not valid.` ya da `The node file is not the file that was signed.` | Gelen dosya resmi dosyanın kendisi değil. İndirme eksik olabilir ya da biri yolda onu değiştirmiş olabilir. | Komutu bir kez daha çalıştırın. Yine aynısı gelirse başka bir sekmeden kurun ve durumu desteğe bildirin. |
| `The node file is not for this server's architecture.` | Çevrimdışı kurulumda başka mimarinin dosyasını indirmişsinizdir. | Sunucuda `uname -m` yazın. `x86_64` ise dosya `amd64`, `aarch64` ise dosya `arm64` olmalıdır. |
| `The node file's version is not the panel's version.` | Düğüm dosyası panelin sürümüyle aynı değil. | Düğüm dosyasını başka bir yerden değil, bu panelin “Çevrimdışı” sekmesinden indirin. |
| `Put the node package (.tar.gz), or the node file and its signature file (.release), in this folder` | Çevrimdışı kurulumda düğüm paketi, komutu çalıştırdığınız klasörde yok. | `ls` ile `tunnelsaz-node-...tar.gz` dosyasının orada olduğuna bakın ve komutu aynı klasörde çalıştırın. |
| `error: port 28443 is already in use by another program; choose a free port with --port …` | Bu sunucuda başka bir program düğüm portunu kullanıyor. | Panelde aynı sunucunun “Düzenle” düğmesine basın, “Düğüm portu”nu değiştirin ve sonra “Yeni kurulum komutu”na basın. |
| `error: systemd is required but is not running on this server` | Sunucuda `systemd` yok. Genellikle ucuz container tabanlı sunucular böyledir. | Sunucunun işletim sistemini normal Ubuntu ya da Debian yapın veya başka bir sunucu alın. |
| `error: this node is already paired with a panel; run install with --force to pair it again …` | Bu sunucu önceden bir panele bağlı. | Aynı panele yeniden bağlanmasını istiyorsanız aynı sunucunun sayfasında “Yeniden bağlan” düğmesine basın. Komutu kendisi `--force` içerir. |

**Düzeldiğini nereden anlarsınız:** Terminal sonunda `TunnelSaz node installed and listening on port …` yazar. Sonra panelde “Bağlan” düğmesine basın.

## Sunucu yeniden başlatıldıktan sonra düğüm açılmadı

**Belirti:** Sunucu yeniden başlatıldıktan sonra panelde “Erişilemiyor” ya da “Düğüm hizmeti kapalı” olarak kalır, veya o sunucunun tünelleri çalışmaz.

**Neden olur:**

1. Yalnızca ücretli planın tünelleri kapalıysa genellikle sorun yoktur. Yeniden başlatmadan sonra bu tüneller ilk yeni çevrimiçi doğrulamayı bekler; düğüm bunu yalnızca panel üzerinden alır. Panel bu sunucuya ulaşana kadar açılmazlar. [Tüneller panelsiz de çalışır](../../what-is-a-node/#tüneller-panel-olmadan-da-çalışır) bölümüne bakın.
1. Düğüm hizmeti kendiliğinden açılacak şekilde ayarlı değildir. Örneğin biri onu `disable` yapmıştır.
1. Düğüm açılırken hata vermiştir.

**Ne yapmalı:** Aynı sunucuda:

```sh
sudo systemctl enable --now tunnelsaz-node
sudo journalctl -u tunnelsaz-node -b -n 50
```

İlk komut düğümü açar ve sonraki yeniden başlatmalar için de açık bırakır. İkinci komut düğüm günlüğünün son 50 satırını bu açılıştan gösterir. Sunucuda panelde “Erişilemiyor” durumu varsa [sunucuda “Erişilemiyor” durumu var](#sunucuda-erişilemiyor-durumu-var) bölümüne de bakın.

**Düzeldiğini nereden anlarsınız:** `sudo systemctl is-enabled tunnelsaz-node` komutu `enabled` der, sunucu panelde “Bağlı” olur ve birkaç saniye sonra tüneller “Etkin” olur.

## Sonraki adım

Sunucular “Bağlı”ysa ama bir tünel çalışmıyorsa [tünel sorun giderme](../tunnels/) bölümüne bakın.
