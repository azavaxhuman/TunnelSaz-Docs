---
title: Düğüm nedir?
description: Düğüm, her sunucudaki TunnelSaz programıdır; panel kapalıyken bile tünelleri çalıştırır ve sağlıklı tutar.
---

Düğüm (node), her sunucuya kurulan ve tünelleri o sunucuda çalıştıran küçük TunnelSaz programıdır. Bu sayfayı okuduktan sonra düğümün ne yaptığını, tünellerin panel olmadan neden çalıştığını ve düğüm portunun kontrol portundan farkını bilirsiniz. Kurulumu [düğüm kurulumu ve panele bağlanma](../install-node/) bölümünde verilmiştir.

## Panel, düğüm ve motor

TunnelSaz’ın üç bölümü vardır:

- **Panel**, tarayıcıda açtığınız sayfadır. Kararları siz panelde verirsiniz: hangi tünel, hangi motorla, hangi portta.
- **Düğüm** her sunucuda oturur ve işi yapar. Panelin gönderdiği ayarları o sunucunun diskinde tutar ve motorları açar, kapatır, sağlıklı tutar.
- **Motor** (engine) tünelin kendisini oluşturan programdır, örneğin Rathole ya da GOST. Düğüm, her tünelin her tarafını `systemd` içinde ayrı bir program olarak çalıştırır.

Bir restoran gibidir: panel sipariş kasası, düğüm her mutfağın şefi, motorlar da ocaklardır. Sipariş bir kez kaydedilir, sonra mutfak yemeği kendi başına hazır tutar.

Panel sunucusunun da kendi düğümü vardır. Panelin İran sunucusuna kurulması aynı sunucunun düğümünü de kurar ve panele bağlar. Bu yüzden “Sunucular” sayfasında baştan bir sunucu vardır; her başka sunucu, örneğin yurt dışı sunucusu için ayrı bir düğüm kurarsınız.

<figure style="max-width:640px;margin-inline:auto">
<svg viewBox="0 0 640 220" role="img" aria-label="İran sunucusundaki panel, düğüm portu üzerinden her sunucunun düğümüne bağlanır. İki sunucunun motorları kontrol portu üzerinden birlikte tünel oluşturur." style="width:100%;height:auto;font-family:inherit" fill="none" stroke="currentColor" stroke-width="2">
  <defs><marker id="ts-node-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor" stroke="none"/></marker></defs>
  <rect x="380" y="20" width="240" height="180" rx="14"/>
  <rect x="20" y="20" width="240" height="180" rx="14"/>
  <rect x="470" y="50" width="130" height="40" rx="10"/>
  <rect x="400" y="110" width="200" height="34" rx="10"/>
  <rect x="400" y="152" width="200" height="34" rx="10"/>
  <rect x="40" y="110" width="200" height="34" rx="10"/>
  <rect x="40" y="152" width="200" height="34" rx="10"/>
  <path d="M535 90 V108" marker-end="url(#ts-node-arrow)"/>
  <path d="M470 70 C330 70 300 100 242 122" marker-end="url(#ts-node-arrow)" stroke-dasharray="6 5"/>
  <path d="M400 169 H240" stroke-width="3"/>
  <g fill="currentColor" stroke="none" text-anchor="middle" font-size="14">
    <text x="500" y="42" font-size="15">İran sunucusu</text>
    <text x="140" y="42" font-size="15">Yurt dışı sunucusu</text>
    <text x="535" y="75">Panel</text>
    <text x="500" y="132">Düğüm</text>
    <text x="500" y="174" font-size="12">Motor (tünelin bir ucu)</text>
    <text x="140" y="132">Düğüm</text>
    <text x="140" y="174" font-size="12">Motor (tünelin diğer ucu)</text>
    <text x="330" y="66" font-size="12">Düğüm portu</text>
    <text x="320" y="160" font-size="12">Kontrol portundan tünel</text>
  </g>
</svg>
</figure>

## Tüneller panel olmadan da çalışır

Düğüm, tünellerin tüm ayarlarını kendi sunucusunun diskinde tutar ve her tünelin her tarafı ayrı bir programdır. Bu yüzden panel kapanırsa, sunucuya ulaşamazsa ya da hatta silinirse tüneller açık kalır. Panel yalnızca bir şeyi değiştirmek, durumu görmek ve bildirim göndermek için gerekir.

Bir istisna vardır: ücretli plandaki tüneller [lisansın çevrimiçi doğrulamasına](../license/) bağlıdır ve düğüm bu doğrulamayı yalnızca panel üzerinden alır. Panel kapalıysa ücretli tüneller son çevrimiçi doğrulamanın bitimine kadar, yani 4 güne kadar çalışır. Ücretsiz plandaki tüneller hiçbir doğrulamayı beklemez.

## Tünellerin sağlığı ve geçiş düğümün işidir

Kaynak sunucudaki düğüm her birkaç saniyede kendi tünellerinin sağlığını ölçer. Hizmetin [otomatik yedek yolu](../failover/) ya da [yük dengelemesi](../load-balancing/) varsa tüneli düğümün kendisi değiştirir ya da bozuk tüneli yük dengelemenin dışına alır. Panel yalnızca sonucu gösterir ve Telegram iletisi gönderir. Bu yüzden bu işler panel kapalıyken de sürer.

## Düğüm portu ve kontrol portu

Bu ikisini karıştırmayın:

| | Düğüm portu | Kontrol portu |
| --- | --- | --- |
| Kim bağlanır? | Panel, her sunucunun düğümüne | Tünelin bir ucundaki motor, diğer ucun motoruna |
| Ne için? | Ayar göndermek ve durum almak | Tünelin kendisini kurmak |
| Kaç tane? | Her sunucu için bir tane, varsayılan `28443` | Her tünel için bir tane, “Tünel oluştur” formunda |
| Nerede değişir? | “Gelişmiş ayarlar” (“Sunucu ekle” sırasında), ya da `tunnelsaz-node port set` | Aynı tünelin oluşturma ya da düzenleme formunda |

Panel düğüme bağlanır, tersi olmaz. Bu yüzden İran sunucusunun yurt dışı sunucusunun düğüm portuna erişmesi gerekir. İki sunucu arasında güvenlik duvarı varsa düğüm portunu panel sunucusunun IP adresine açın.

## Düğüm ve panel güvenli nasıl konuşur?

- **Kurulum komutu:** Panel her sunucu için son kullanma tarihi olan tek kullanımlık bir token oluşturur. token, binanın girişindeki tek kullanımlık anahtar gibidir: yalnızca bir kez çalışır ve bağlantıdan sonra silinir. token’ın kendisi ağda hiçbir zaman gönderilmez. Panel ve düğüm yalnızca ikisinin de ona sahip olduğunu birbirine kanıtlar.
- **Bağlantıdan sonra:** Panel her düğüm için bir sertifika imzalar ve düğüm yalnızca sertifikası aynı imzayla uyuşan panelle konuşur. Tüm iletişim şifrelidir (TLS). Başka biri düğüm portunu bulursa düğüm ondan yanıt vermez.
- **Sürüm imzaları:** Düğüm yalnızca TunnelSaz’ın resmi sürüm imzasını taşıyan dosyayı kurar ya da günceller ve motorları kurmadan önce kayıtlı özet değerleriyle ölçer.

## Panel sunucusu elden giderse

Tüneller sunucularda açık kalır; yukarıda söylediğimiz ücretli plan istisnasıyla. Paneli [yedekten](../maintenance/#geri-yükleme) yeni bir sunucuya geri yükleyin. Yedek, panelin düğümleri imzaladığı anahtarı içerir; bu yüzden düğümler yeniden kurulmadan yeni panele bağlanır. Yedek olmadan bu anahtar kaybolur ve her düğümü baştan kurup bağlamanız gerekir. Bu yüzden yedeği panel sunucusunun dışında güvenli bir yerde tutun.

## Düğüm yeniden başlatılırsa

Sunucu yeniden başladıktan sonra `systemd` düğümü ve tüm tünelleri kendisi açar ve düğüm ayarları diskten okur. Bir şey yapmanız gerekmez. Yalnızca ücretli plandaki tüneller panel üzerinden gelen ilk yeni çevrimiçi doğrulamayı bekler. Panel açıksa bu birkaç saniye sürer. Panel kapalıysa panel açılana kadar beklerler.

## Düğümle günlük işler

- **Güncelleme:** Düğümler panelde her sunucunun sayfasından güncellenir. Ücretsiz planda tüneller açık kalır. Ücretli planda o sunucunun tünelleri birkaç saniye kesilir ve sonra kendiliğinden geri döner. [Düğüm güncellemeleri](../maintenance/#düğümleri-güncelleme) bölümüne bakın.
- **`tunnelsaz-node` konsolu:** Her sunucuda `sudo tunnelsaz-node` durum, port, günlük, yeniden başlatma, dosyadan güncelleme ve güvenlik duvarı kontrolü menüsünü açar. [Düğüm konsolu](../install-node/#düğüm-konsolu) bölümüne bakın.
- **“Yeniden bağlan”:** Bir sunucunun düğümü bozulur ya da baştan kurulursa o sunucunun sayfasında “Yeniden bağlan” düğümü panele yeniden bağlayacak yeni bir kurulum komutu oluşturur. [Sunucuları yönetme](../servers/#yeniden-bağlanma-ve-yeni-kurulum-komutu) bölümüne bakın.
- **Silme:** Panelde “Sunucuyu sil” yalnızca sunucuyu panelden kaldırır. Düğümün kendisi aynı sunucuda `tunnelsaz-node uninstall` ile silinir. [Kaldırma](../maintenance/#kaldırma) bölümüne bakın.

## Sonraki adım

Şimdi [düğümü yurt dışı sunucusuna kurun ve panele bağlayın](../install-node/).
