---
title: Sunucuları yönetme
description: Her sunucunun sayfası, düzenleme, yeniden bağlanma, silme ve birkaç sunucu üzerinde toplu işlemler.
---

Bu sayfa, panele eklediğiniz sunucularla yapılan günlük işleri anlatır. Yeni sunucu ekleme ve düğüm kurulumu [düğüm kurulumu ve panele bağlanma](../install-node/) bölümünde verilmiştir. Bu sayfayı okuduktan sonra her sunucunun durumunu nerede göreceğinizi, adresini ya da portunu nasıl değiştireceğinizi ve artık ihtiyacınız olmayan bir sunucuyu nasıl kaldıracağınızı bilirsiniz.

## Sunucu listesi

“Sunucular” sayfası tüm sunucuları tek bir tabloda gösterir: “Sunucu”, “Adres”, “Durum”, “CPU”, “Bellek”, “Düğüm sürümü” ve “Son görülme”. Panelin kurulu olduğu sunucuda “Yerel düğüm” etiketi vardır.

- Tablonun üstündeki filtreyle “Tümü”, “Bağlı” ve “Çevrimdışı veya beklemede” arasında geçiş yapın. “Beklemede”, sunucunun eklendiği ama düğümünün henüz kurulmadığı ya da bağlanmadığı anlamına gelir.
- Arama kutusuna sunucunun adını ya da adresini yazın.
- Her satırın yanındaki menüde “Düzenle”, “Bağlan” ve “Sil” bulunur. Satırın kendisine dokununca o sunucunun sayfası açılır.

Bir sunucunun durumu “Erişilemiyor” ya da “Yeniden bağlanmalı” ise [sunucu ve düğüm sorun giderme](../troubleshooting/servers/) bölümüne bakın.

## Her sunucunun sayfası

Her sunucunun sayfasında üç sekme vardır.

### Genel bakış

- **“Canlı durum”:** Son “2 dakika” ya da “15 dakika” içindeki CPU, bellek ve ağ hızı (alma ve gönderme) grafiği. Bu grafik sayfayı açtığınız andan itibaren dolar ve hiçbir yerde saklanmaz. Sayfadan çıkarsanız baştan başlar.
- **“Bu sunucudaki tüneller”:** Bu sunucunun kaynak sunucu ya da varış sunucusu olduğu tüm tüneller.
- **“Düğüm güncellemesi” kartı:** Bu sunucunun düğüm sürümünü panelle birlikte gelen sürümle karşılaştırır ve bir düğmeyle düğümü günceller. Ayrıntısı [düğüm güncellemeleri](../maintenance/#düğümleri-güncelleme) bölümünde verilmiştir.
- **Güvenlik duvarı uyarısı:** Sunucuda `ufw` gibi bir güvenlik duvarı açıksa panel “Yurt dışı sunucusunda ufw güvenlik duvarı etkin” diye yazar ve açık olması gereken portların listesini, her birinin kullanımıyla birlikte verir: “Panelden düğüme bağlantı”, “Hizmet portu” ya da “Tünel kontrol kanalı”. Panel güvenlik duvarını kendisi değiştirmez. Bu portları kendiniz açın.

### Bilgiler ve sistem

Bu sekme sunucunun bilgilerini gösterir: “Adres”, “Konum”, “Genel adres”, “Panel bağlantı rotası” (“Yerel”, “Doğrudan”, “Proxy üzerinden” ya da “Yapılandırma üzerinden” seçeneklerinden biri), “Son görülme”, “Eşleştirildi”, “Düğüm sürümü” ve “Sertifika parmak izi”.

Sertifika parmak izi (fingerprint), düğümün kimlik kartı gibi çalışan kısa bir dizedir. Panel onunla, ilk bağlanılan düğümün aynısıyla konuştuğundan emin olur. “Sistem bilgileri” bölümü de işletim sistemini, çekirdeği, mimariyi, işlemciyi, belleği ve sunucunun ne kadar süredir açık olduğunu söyler; altında “Diskler” ve “Ağ arayüzleri” gelir.

:::caution[“Düğümün yürütülebilir dosyası panelin gönderdiği dosyayla eşleşmiyor”]
Sunucu sayfasının üstünde bu uyarıyı gördüyseniz sunucudaki düğüm dosyası panelin gönderdiği dosyadan farklıdır. Birileri onu kurcalamış olabilir. Düğümü “Düğüm güncellemesi” kartından yeniden güncelleyin ya da baştan kurun.
:::

### Bağlantı

Bu sekme yalnızca sunucu henüz bağlanmadıysa ya da yeniden bağlanması gerekiyorsa işe yarar. [Düğüm kurulumu](../install-node/) bölümündeki aynı adımları gösterir.

## Sunucuyu düzenleme

Sunucu sayfasının menüsünden “Düzenle” düğmesine basın. “Sunucuyu düzenle” penceresinde şunlar vardır:

- **Ad ve adres:** Panelde gördüğünüz ad ve panelin sunucuya bağlanmak için kullandığı adres.
- **“Düğüm portu”:** Varsayılan `28443`. Bu alan yalnızca panelin bağlandığı portu değiştirir. Düğüm portunu sunucunun kendisinde değiştirdiyseniz (`sudo tunnelsaz-node port set` ile), buraya da aynısını yazın.
- **“Sunucu konumu (isteğe bağlı)”:** “Ülke” ve “Şehir” yalnızca sunucuyu [pano](../dashboard/) haritasında göstermek içindir. Sunucunun kendisi ülkesini bildirmişse panel onu önerir ve “Bu ülkeyi kullan” ile kabul edersiniz.
- **“Sunucunun genel adresi”:** Her tünelin diğer sunucusunun bu sunucuya bağlanmak için kullandığı IP ya da alan adı. Boş kalırsa yukarıdaki adres kullanılır. IP yerine bir alan adı yazarsanız ve sunucunun IP adresi sonradan değişirse yalnızca alan adının DNS kaydını değiştirmeniz yeterlidir.
- **“Panel bağlantısı için proxy”:** Yalnızca panel bu sunucuya doğrudan bağlanamıyorsa gerekir. “Proxy türü” ya da “Proxy adresi”dir (panel sunucusunda çalışan proxy) veya “Yapılandırmalarım bölümünden bir yapılandırma”dır (panel [yapılandırmalarınızdan](../configs/) biriyle bir Xray başlatır ve onun üzerinden bağlanır). Panel ile düğüm arasındaki bağlantı proxy içinde de şifreli kalır.

## Yeniden bağlanma ve yeni kurulum komutu

Sunucu sayfasının menüsünde henüz bağlanmamış sunucunun “Yeni kurulum komutu”, daha önce bağlanmış sunucunun “Yeniden bağlan” seçeneği vardır. İkisi de yeni bir kurulum komutu oluşturur ve kurulum penceresini açar.

- **“Yeni kurulum komutu”:** Önceki kurulum komutunun süresi dolduysa (“Kurulum komutunun süresi doldu. Yeni bir kurulum komutu oluşturun.”). Her kurulum komutu varsayılan olarak bir saat geçerlidir.
- **“Yeniden bağlan”:** Sunucu “Yeniden bağlanmalı” durumundayken, örneğin düğümü baştan kurduktan ya da paneli yeni bir sunucuya taşıdıktan sonra. Panelin bu sefer oluşturduğu komutta `--force` seçeneği vardır; böylece düğüm önceki bağlantısını bırakır. Tüneller ve sunucu ayarları panelde değişmez.

Komutu ilk seferdeki gibi sunucunun kendisinde çalıştırın. Adımlar [düğüm kurulumu](../install-node/#panele-bağlanma) bölümünde verilmiştir.

## Sunucuyu silme

Sunucu sayfasının menüsünden “Sunucuyu sil” düğmesine basın. Panel şunu sorar:

> “Yurt dışı sunucusu” sunucusu panelden silinecek. Düğüm sunucunun kendisinden silinmez; yeniden bağlanması için baştan kurulup bağlanması gerekir.

İki not:

- Üzerinde hâlâ hizmet oluşturulmuş bir sunucu silinmez. Panel o hizmetlerin adını söyler. Önce o hizmetleri silin ([hizmet ve tünel yönetimi](../services/#tüneli-ya-da-hizmeti-silme)).
- Panelden silmek düğümü sunucudan kaldırmaz. Düğümü sunucunun kendisinden temizlemek için [kaldırma](../maintenance/#kaldırma) bölümüne bakın.

## Birkaç sunucu üzerinde birlikte çalışma

“Toplu işlemler” düğmesinin “Sunucular” sayfasında iki işi vardır:

- **“Sunucuları eşitle”:** Panel her sunucu için düşündüğü durumu (tünelleri ve ayarları) seçilen sunuculara yeniden gönderir. Bir sunucunun yeni bir değişikliği almadığını düşündüğünüzde işe yarar.
- **“Sunucuları sil”:** Seçilen sunucuları tek tek panelden siler, tek sunucu silme kuralıyla aynı şekilde.

## Sonraki adım

Sunucularınızda tünel oluşturmak için [ilk tüneli oluşturma](../quickstart/) bölümüne, tünelleri düzenlemek ve yeniden başlatmak için [hizmet ve tünel yönetimi](../services/) bölümüne bakın.
