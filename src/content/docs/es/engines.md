---
title: Tipos de túnel y elección del motor
description: Conoce el túnel directo y el inverso y elige el motor adecuado para el protocolo del servicio y la red entre los dos servidores.
---

Esta página te ayuda a elegir el tipo de túnel y el motor (engine) adecuados para tu servicio. Cuando creas un túnel, el panel te pregunta tres cosas. El protocolo del servicio indica si tu programa usa `TCP`, `UDP` o ambos. El tipo de túnel indica la dirección de la conexión entre los dos servidores. El motor y el método de transporte (transport) también determinan cómo se mueve el tráfico entre ellos.

:::tip[¿En qué se diferencian TCP y UDP?]
`TCP` es como un envío certificado: cada pieza debe llegar y, si se pierde, se vuelve a enviar. Los sitios web, SSH y la mayoría de los programas usan `TCP`. `UDP` es como una emisión en directo: las piezas van una detrás de otra y, si una se queda atrás, el programa no la espera. Los juegos en línea, las llamadas de voz y DNS suelen usar `UDP`. Si no sabes cuál usa tu programa, empieza por `TCP`.
:::

## ¿Túnel directo o inverso?

| «Tipo de túnel» | ¿Quién inicia la conexión? | ¿En qué servidor está el puerto de control? |
| --- | --- | --- |
| «Directo» | El servidor de origen se conecta al servidor de destino. | Servidor de destino |
| «Inverso» | El servidor de destino se conecta al servidor de origen. | Servidor de origen |

En ambos casos, el usuario se conecta al **puerto de entrada del servidor de origen**. El tráfico llega del **servidor de destino** a la **dirección objetivo y el puerto objetivo**. La única diferencia es qué servidor inicia la conexión entre ambos. En el ejemplo fijo de la guía, si el servidor extranjero puede conectarse al servidor de Irán pero no al contrario, elige «Inverso».

:::tip[Un ejemplo de la vida real]
Un túnel «Directo» es como si el servidor de Irán llamara al servidor extranjero y mantuviera la línea abierta. Un túnel «Inverso» es al revés: el servidor extranjero llama al servidor de Irán. Sirve para cuando una llamada desde Irán no llega al servidor extranjero, por ejemplo porque el camino desde Irán hasta ese servidor está bloqueado, pero el servidor extranjero sí puede llamar a Irán. En ambos casos, cuando la línea está conectada, todo lo que los usuarios envían al servidor de Irán va por esa misma línea hasta el servidor extranjero. Si no sabes qué dirección está abierta, prueba las dos o usa el [Buscador de túneles](../tunnel-finder/).
:::

![Página «Crear túnel» con el paso «Tipo de túnel» y la vista previa de la ruta directa e inversa](../../../assets/shots/es/engines.png)

## ¿Con qué motor empezar?

1. Determina el protocolo del programa. Para un sitio web o SSH, normalmente basta con `TCP`. Si el programa también necesita `UDP`, elige la opción adecuada en el formulario desde el principio.
1. Mira qué servidor puede iniciar una conexión al puerto de control del otro servidor. Elige esa dirección.
1. Entre las opciones que el panel muestra como disponibles para esta combinación, elige un motor y un método de transporte. Cuando varias opciones sirven, pruébalas en estos mismos dos servidores con el [Buscador de túneles](../tunnel-finder/).

El protocolo del servicio puede ser distinto del protocolo del puerto de control. Por ejemplo, en [Hysteria 2](../engine-guides/hysteria/) el puerto de control es `UDP` y el servicio en sí puede ser `TCP`. Comprueba el acceso a cada puerto según el papel que cumple.

Si tu programa necesita tanto TCP como UDP, comprueba la compatibilidad con ambos **en el mismo método de transporte**. Por ejemplo, [Backhaul](../engine-guides/backhaul/) usa el método `tcp` para transportar los dos protocolos. [Phantun](../engine-guides/phantun/) solo transporta un puerto UDP. Si los dos servidores tienen arquitecturas distintas, el método de transporte debe ser compatible con ambas. La arquitectura es el tipo de procesador del servidor: la mayoría de los servidores son `amd64` y algunos son `arm64`. El comando `uname -m` en cada servidor lo muestra: `x86_64` significa `amd64` y `aarch64` significa `arm64`.

## Guía de motores

| Si buscas esto | Guías |
| --- | --- |
| Túnel inverso entre dos servidores | [Rathole](../engine-guides/rathole/), [Rathole Plus](../engine-guides/rathole-plus/), [Backhaul](../engine-guides/backhaul/), [Frp](../engine-guides/frp/) |
| Elegir entre túnel directo e inverso | [Shift Tunnel y Shift Tunnel Reverse](../engine-guides/shift-tunnel/), [GOST y GOST Reverse](../engine-guides/gost/), [Xray y Xray Reverse](../engine-guides/xray/) |
| Túnel directo con WebSocket, TLS u otras opciones | [Chisel](../engine-guides/chisel/), [Wstunnel](../engine-guides/wstunnel/), [WatTunnel](../engine-guides/wattunnel/), [WaterWall](../engine-guides/waterwall/) |
| Túnel directo con puerto de control `UDP` | [Hysteria 2](../engine-guides/hysteria/), [WireGuard](../engine-guides/wireguard/), [AmneziaWG](../engine-guides/amneziawg/) |
| Llevar un puerto `TCP` sobre DNS | [DNSTT](../engine-guides/dnstt/), [MasterDnsVPN](../engine-guides/masterdnsvpn/), [Slipstream](../engine-guides/slipstream/) |
| Métodos que dependen de la red y la configuración de los dos servidores | [PingTunnel](../engine-guides/pingtunnel/), [Phantun](../engine-guides/phantun/), [Paqet y Paqet Plus](../engine-guides/paqet/), [IPX](../engine-guides/ipx/), [Kernel Link](../engine-guides/kernel-link/), [Kernel Forward](../engine-guides/kernel-forward/) |

En el paso «Motor del túnel», los motores propios de TunnelSaz y los de pago están arriba, en «Motores especiales», y los gratuitos, debajo. El transporte se elige después del motor, en el paso «Conectar».

Si solo quieres enviar un puerto de un servidor a la dirección objetivo y el puerto objetivo, consulta [Reenvío de puertos](../port-forward/).

## Nombres de los métodos de transporte en lenguaje sencillo

No hace falta saberlos todos. Para cada combinación, el panel muestra solo los métodos que encajan, y el [Buscador de túneles](../tunnel-finder/) también los prueba por ti. Esta tabla solo dice aproximadamente qué significa cada nombre.

| Nombre | ¿Qué significa? |
| --- | --- |
| `tcp` | Una conexión simple entre dos servidores. Es rápido y sirve para empezar y probar. En la mayoría de los motores no cifra los datos por sí mismo, pero algunos motores como IPX y WaterWall añaden cifrado encima. La guía de cada motor lo indica. |
| `tls` | El mismo candado que tienen los sitios `https`. Cifra los datos para que no se lean por el camino. |
| `tcpmux`, `wsmux` y `wssmux` | Los mismos `tcp`, `ws` y `wss`, con la diferencia de que llevan varias conexiones de usuarios sobre una conexión compartida. |
| `mtls` y `mwss` | Los mismos `tls` y `wss`, que llevan varias conexiones sobre una conexión compartida. |
| `phts` | Envía el tráfico en varias peticiones HTTP cortas sobre `tls`. |
| `ws` y `wss` | WebSocket, un método que los sitios usan para mensajes en vivo. El tráfico se parece al de un sitio web. `wss` es el mismo `ws` con un candado `tls`. |
| `grpc`, `h2` y `xhttp` | Hacen que el tráfico se parezca a las peticiones habituales de los sitios actuales. |
| `quic`, `kcp` y `udp` | Funcionan sobre UDP. En una ruta donde se pierden muchos paquetes, a veces son más rápidos que `tcp`. |
| `h3` y `wts` | Funcionan sobre HTTP/3, que va sobre UDP, así que el puerto de control debe ser accesible por UDP. `wts` significa WebTransport. |
| `salamander` | Un método de Hysteria que mezcla los paquetes `quic` para que no se parezcan a QUIC normal. |
| `faketcp` | Hace que los paquetes UDP se parezcan a TCP, para una red que frena o bloquea UDP. No tiene cifrado. |
| `nat` | Envía el puerto directamente al otro servidor con el propio `nftables` de Linux. No tiene cifrado. |
| `noise` | Cifrado ligero entre dos servidores, sin certificado. |
| `reality` | Un método de Xray que hace que la conexión se parezca a conectarse a otro sitio web conocido y no necesita certificado. |
| `https` | En Shift Tunnel, una conexión que desde fuera parece un navegador que visita una web y lleva todos los puertos. |
| `icmp` | Lleva el tráfico en los mismos paquetes que envía el comando `ping`. |
| `doh` y `dot` y motores DNS | Llevan el tráfico en consultas DNS, es decir, el mismo sistema que convierte el nombre de un sitio en una IP. Es lento, pero a veces es la única vía abierta. |
| `gre`, `ipip`, `sit` y `ip6ip6` | En Kernel Link, un túnel que crea el propio Linux, sin programa aparte. Es ligero y rápido, pero no tiene cifrado. IPX también tiene los métodos `gre` e `ipip`, pero ahí es el propio IPX el que cifra los datos. |
| `gre-udp` y `ipip-udp` | Los mismos `gre` e `ipip` que van dentro de paquetes UDP. Los dos servidores deben tener IPv4. |

## ¿Cómo probar tu elección?

1. Primero crea un solo servicio de prueba con los valores sugeridos del panel.
1. Desde el lado del usuario, prueba una petición real de ese mismo programa. Por ejemplo, si el servicio es UDP, pruébalo con un programa UDP.
1. Si el tráfico pasa pero la velocidad o la estabilidad no son buenas, compara dos métodos en los mismos servidores y el mismo servicio. Para diagnosticar el problema puedes usar [Medir velocidad y estabilidad](../performance/) y [Resolver errores de conexión](../troubleshooting/).

## Página «Protocolos» del panel

El menú «Protocolos» muestra la lista de todos los motores de este panel, tal como vienen en el paquete del panel. Cuando quieres saber si un motor está en tu plan o qué métodos de transporte tiene, aquí es más rápido que en el formulario «Crear túnel». Para cada motor ves lo siguiente:

- **«Plan»:** «Free», Pro o Plus. «Algunos ajustes en Pro» significa que el motor en sí es gratuito pero algunas de sus opciones son de pago.
- **«Versión»:** la versión del programa del motor que viene con el panel. «Integrado en el panel» significa que el motor no tiene un programa aparte y que el nodo y el kernel del servidor hacen su trabajo.
- **«Transportes»:** los métodos de transporte de ese motor. El significado de cada nombre está en [la tabla de arriba](#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).
- **«Tráfico compatible»:** TCP, UDP, «Paquetes sin procesar» (motores que en vez de conexiones mueven paquetes de red), «Sobre DNS» y si también funciona sobre IPv6. La etiqueta amarilla «Sin cifrado» significa que este motor no cifra el tráfico entre los dos servidores.
- **«Licencia»:** la licencia de código abierto del propio motor, como `MIT` o `Apache-2.0`.

## ¿Por qué está desactivada una opción en el formulario?

La dirección de la conexión, el protocolo del servicio, la arquitectura de los servidores y la licencia determinan qué opciones están disponibles. Si un motor o un método de transporte está desactivado, lee la explicación que aparece a su lado. Por ejemplo, algunos métodos solo están disponibles en `amd64` y otros solo transportan un puerto del servicio.

## Siguiente paso

En vez de adivinar, prueba los motores en tus dos servidores: [Buscador de túneles](../tunnel-finder/).
