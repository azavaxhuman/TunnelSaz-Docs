---
title: SOCKS5 ağ geçidi
description: Bir hizmetin ya da yönlendirmenin portunu yalnızca SOCKS5 kullanıcı adına ve parolasına sahip olan kişiye açın.
---

SOCKS5 ağ geçidi, giriş portunun kapısındaki bekçi gibidir. Port her zamanki hedefine sahiptir, ama yalnızca doğru kullanıcı adı ve parolayla giren kişiyi geçirir. Bu sayfa ağ geçidinin ne zaman işe yaradığını ve nasıl açılacağını anlatır. Bu özellik Pro ve Plus planlarında yer alır ([planlar](../plans/)).

SOCKS5, Xray dahil birçok uygulamanın tanıdığı eski ve basit bir proxy protokolüdür. TunnelSaz ağ geçidi onun yalnızca giriş bölümünü kullanır:

- Uygulamanın SOCKS5 isteğinde istediği adres okunmaz. Doğru girişten sonra bağlantı her zaman o portun kendi hedef adresine ve hedef portuna gider. Bu yüzden bu port, siteleri açmak için sıradan bir proxy gibi kullanılamaz.
- Girişi reddedilen bağlantı hiçbir zaman tünele ya da hedef adrese ulaşmaz. Bir IP adresinden 10 dakika içinde 5 hatalı girişten sonra 15 dakikaya kadar yeni bağlantı kabul edilmez.
- Yalnızca TCP bağlantıları geçer. UDP, SOCKS5 üzerinden çalışmaz.

:::caution[SOCKS5 hiçbir şeyi şifrelemez]
SOCKS5’te kullanıcı adı, parola ve trafik şifresiz gönderilir. Bağlantı yolunu gören herkes bunları okuyabilir ve bu protokol kolayca algılanır. Ağ geçidi, yabancıların portunuzdan geçmemesi içindir; trafiği gizlemek için değil.
:::

## Ağ geçidini açma

Ağ geçidi her port satırında ayrıdır; hem hizmet portlarında hem de [port yönlendirmede](../port-forward/).

1. “Tünel oluştur” ya da “Hizmeti ve portları düzenle” formunda, veya port yönlendirme formunda port satırının altındaki “Yalnızca SOCKS(5) ile giriş” anahtarını açın.
1. “SOCKS(5) kullanıcı adı” ve “SOCKS(5) parolası” alanlarını yazın ya da “Yeni parola oluştur” düğmesine basın.
1. Yalnızca belirli birkaç IP adresi bağlanacaksa onları “Yalnızca bu adresler (isteğe bağlı)” alanına yazın, her satırda bir IP ya da bir ağ, en fazla 32 öğe. Boş kalırsa parolayı bilen herkes bağlanır.
1. Kaydedin.

Ağ geçidini açtığınızda, portun dinleme adresini kendiniz seçmediyseniz panel onu `127.0.0.1` yapar. Yani porta yalnızca kaynak sunucunun içinden erişilir. Porta sunucunun dışından da erişilmesi gerekiyorsa dinleme adresini değiştirin. Bu durumda panel “Bu port sunucunun dışından da erişilebilir...” der ve kullanıcı adı ile parola zorunlu olur.

Ağ geçidi olan port panelde “SOCKS(5)” etiketi alır. Yanındaki “SOCKS(5) bağlantısı” düğmesi “SOCKS(5) bağlantısını kopyala” ve “Xray örneğini kopyala” seçeneklerini verir.

Ağ geçidi tüm motorlarla çalışır. Tek istisna, IPv6 üzerinden Kernel Forward’dur.

## Ne zaman işe yarar?

“SOCKS(5) bağlantısı” penceresi üç durumu açıklar:

- **Xray aynı sunucuda:** Xray İran sunucusunda çalışır ve varış sunucusuna bir outbound’u vardır; örneğin 3x-ui’deki bir inbound’a VLESS. Aynı outbound’un trafiğini bu SOCKS5 üzerinden geçirin. Port `127.0.0.1` üzerinde kalır ve dışarıdan görünmez. Siteleri doğrudan açan basit bir socks outbound’u çalışmaz; çünkü inbound, tünelin arkasındaki SOCKS5’i anlamaz.
- **Kullanıcı uygulaması dışarıdan:** Port genel adres üzerinde açıktır. Kullanıcı uygulaması kendi inbound protokolünü aynı SOCKS5’in içinden göndermelidir; örneğin uygulamadaki proxy zinciri ya da `dialerProxy` ile.
- **TunnelSaz olmayan bir sunucuya yönlendirme:** Yönlendirmenin hedefi aynı kalır (örneğin başka bir sunucuda 3x-ui), ama bu porttan yalnızca SOCKS5 parolasına sahip olan kişi geçer.

[Tünelin içinden yapılandırma testi](../configs/#tünelin-içinden-test-etme) şu anda ağ geçidi olan portta çalışmıyor.

## Sonraki adım

Hizmet portlarının tam formu için [hizmet ve tünel yönetimi](../services/#hizmeti-ve-portları-düzenleme) bölümüne bakın.
