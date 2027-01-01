---
title: Sunucu optimizasyonu
description: Birkaç çekirdek ağ ayarını panelden görün, önerileri okuyun ve tek düğmeyle uygulayın ya da geri alın.
---

“Sunucu optimizasyonu” sayfası sunucunun birkaç ağ ayarını inceler ve hangilerinin tünelleriniz için daha iyi olduğunu söyler. Bu ayarlar sunucunun çekirdeğine (kernel) aittir; yani tüm ağ trafiğinin üzerinden geçtiği Linux işletim sistemi çekirdeğine. Bu sayfayı okuduktan sonra her seçeneğin ne yaptığını, uygulamadan önce tam olarak neyin değişeceğini ve pişman olursanız her şeyi nasıl geri alacağınızı bilirsiniz.

:::caution[Bu ayarlar tüm sunucuyu değiştirir]
Bu ayarlar yalnızca tünelleri değil, sunucudaki tüm programları etkiler. Panel ilk değişiklikten önce her ayarın önceki değerini sunucunun kendisinde saklar ve istediğiniz zaman tek düğmeyle o değere geri döndürür.
:::

## Adımlar

1. “Sunucu optimizasyonu” menüsünde sunucuyu seçin. Yalnızca çevrimiçi olan sunucu incelenir. Buraya kadar sunucuda hiçbir şey değişmez.
1. “Sunucu ve rota kontrolü” bölümü çekirdek sürümünü, sanallaştırma türünü ve ana ağ arayüzünü gösterir.
1. Daha kesin bir öneri için “Rota ölçümü için karşı sunucu” alanında tünellerin diğer sunucusunu seçin ve “Rotayı ölç” düğmesine basın. Bu sunucu kaynak sunucuysa test ondan seçilen sunucuya gider, varış sunucusuysa tersi olur. Sonuç şöyle bir şeydir: “İran sunucusundan yurt dışı sunucusuna rota: gecikme 90 ms, kayıp %2, hız ...”.
1. Sunucu rolünü seçin: “Kaynak sunucu”, “Varış sunucusu” veya “Her iki rol”. Panel rolü bu sunucunun tünellerinden tahmin eder ve öneriler role bağlıdır.
1. “Önerilenleri seç” düğmesine basın ya da her seçeneği anahtarıyla açıp kapatın.
1. “Yapılacak değişiklikler” bölümü her ayar için üç değer gösterir: “Şu an”, “Uygulandıktan sonra” ve “İlk değer”. Bunu okuyun.
1. “Değişiklikleri uygula” düğmesine basın ve onaylayın. “Sunucu ayarları uygulandı” iletisi işin bittiği anlamına gelir.

Ayarlar sunucuda saklanır ve yeniden başlatmadan sonra da kalır.

## Hangi rolü seçmelisiniz?

- **“Kaynak sunucu” veya “Varış sunucusu”:** bunlardan birini seçtiyseniz sunucuyu yalnızca o rolde tutmanız daha iyidir. Kaynak olarak ayarlanan sunucuyu başka bir tünelin varış sunucusu yapmayın, tersini de.
- **“Her iki rol”:** bir hizmette kaynak, başka bir hizmette varış olan sunucu için. İki rolün ayarları birlikte açılır ve çakışmaz. Yine de iki rolün trafiği aynı hattı ve işlemciyi paylaşır, bu yüzden başka sunucunuz varsa rolleri ayırın.

Tünelin doğrudan veya ters olması rolü değiştirmez. Kullanıcıların bağlandığı sunucu her zaman kaynak sunucudur. Sunucunun şu anda iki rolü varsa ve siz yalnızca birini seçerseniz panel uyarır ve tek düğmeyle “Her iki rol” seçilir.

## Her seçenek ne yapar?

Her seçeneğin yanında şu etiketlerden biri gelir: “Önerilen”, “İsteğe bağlı”, “Açık” ya da “Zaten etkin” (sunucunun kendisi bu değere sahipti). Her seçeneğin altında da önerinin nedeni gelir; örneğin “Rota 90 ms gecikmeye ve %2 kayba sahip. BBR böyle bir rotada TCP hızını genellikle çok artırır.”

| Seçenek | Ne yapar | Hangi sunucuya yarar |
| --- | --- | --- |
| BBR | Tıkanıklık denetimi algoritmasını BBR yapar. Tıkanıklık denetimi TCP’nin veriyi ne kadar hızlı göndereceğine karar verir. BBR uzak ve kayıplı rotalarda genellikle daha hızlıdır | Her ikisi |
| Ağ tamponları | TCP ve UDP tamponunu 32 megabayta kadar büyütür ki uzak rotada hız boşa gitmesin. Mevcut daha büyük değerler küçültülmez | Her ikisi |
| Açık dosyalar | Aynı anda açık dosya ve bağlantı sınırını yükseltir. Her kullanıcı bağlantısı bir “açık dosya” sayılır | Kullanıcısı çok sunucu |
| Gelen bağlantı kuyruğu | Yeni bağlantı kuyruğunu uzatır ki çok sayıda kullanıcı aynı anda bağlandığında hiçbir bağlantı reddedilmesin | Kaynak sunucu |
| Kapanan bağlantıları yeniden kullanma | Yeni kapanmış bağlantıların çıkış portlarını (`TIME_WAIT`) tükenmesinler diye yeniden kullanır | Varış sunucusu |
| MTU yoklaması | Büyük paketler rotada kaybolursa TCP kendisi daha küçük bir boyut bulur | Her ikisi, zararsız |
| Daha düşük gecikme | TCP Fast Open’ı açar ve bir süre boşta kalmış bağlantıyı sıfırdan başlatmaz | Her ikisi |

Tamponu bir kova gibi düşünün: gidiş dönüşü uzun süren bir rotada sunucunun hattı dolu tutmak için yolda daha fazla veri tutması gerekir. Kova küçükse sunucu bekler ve hız düşer. Panel rota ölçümünden sonra kesin sayıyı söyler: “Bu rotayı doldurmak için yaklaşık ... tampon gerekir, ama şu anki sınır ...”.

:::note[MTU değişmez]
MTU, ağ arayüzündeki bir paketin en büyük boyutudur. Panel MTU’yu değiştirmez, çünkü yanlış bir değer sunucuya erişiminizi kesebilir. Büyük paketlerle sorun yaşıyorsanız “MTU yoklaması” seçeneğini açın.
:::

## Her şeyi geri alma

“Tüm ilk değerleri geri yükle” tüm seçenekleri kapatır ve ilk değişiklikten önce sunucuda bulunan değerleri yeniden yazar. Bir seçeneği kapatıp “Değişiklikleri uygula” düğmesine basarak da yalnızca o seçenek geri döner.

## Uygulanmazsa

- **“Bu sunucu çekirdek ayarlarını değiştirmeye izin vermiyor (genellikle LXC ya da OpenVZ sunucuları). Hiçbir şey değişmedi.”** Ucuz sunucular genellikle container’dır; yani tek bir ortak çekirdek üzerinde birkaç sanal sunucu. Bu sunucularda çekirdek ayarlarını yalnızca sunucu şirketi (provider) değiştirebilir. “Sunucu ve rota kontrolü” bölümü sunucunun container olduğunu zaten söylediyse uygulama büyük olasılıkla reddedilir.
- **“Bu sunucunun çekirdeğinde BBR yok, bu yüzden hiçbir şey değişmedi.”** Sunucunun çekirdeğini güncelleyin ya da BBR olmadan devam edin.
- **“Bu sunucunun düğümü eski ...”** Önce [düğümü güncelleyin](../maintenance/#düğümleri-güncelleme).

## Gelişmiş

Panel ayarları yeniden başlatmadan sonra da kalsın diye sunucuda bu dosyalara yazar: `/etc/sysctl.d/90-tunnelsaz.conf`, `/etc/modules-load.d/tunnelsaz-bbr.conf` (yalnızca BBR için) ve `/etc/security/limits.d/90-tunnelsaz.conf` (yalnızca “Açık dosyalar” için). Her ayarın ilk değeri de düğüm klasöründe saklanır.

Bir sunucudan [düğümü kaldırmadan](../maintenance/#kaldırma) önce “Tüm ilk değerleri geri yükle” düğmesine basın. Düğümü kaldırmak bu dosyaları silmez; ayarlar sunucuda kalır.

## Sonraki adım

Ayarların ne kadar etkisi olduğunu görmek için [hız ve kararlılık ölçümü](../performance/) bölümüne bakın.
