---
title: Licencia y verificación en línea
description: Obtenga una licencia gratuita, conozca la verificación en línea de la licencia de pago y sepa qué pasa si el panel no llega al servicio de licencias.
---

Esta página dice qué es la licencia (license), cómo obtener una licencia gratuita y cómo funciona la verificación en línea (online check) de la licencia de pago. Después de leerla sabrá qué pasa si el panel no llega al servicio de licencias y qué puede hacer al respecto.

El plan, los límites y las funciones del panel se leen solo de la licencia firmada. Hasta que la licencia no esté activa, los servidores no ejecutan ningún túnel. Así que el plan gratuito también necesita licencia. La licencia se obtiene del bot de Telegram [@Tunnelsazbot](https://t.me/Tunnelsazbot).

Cada licencia está vinculada a una instalación del panel. El nodo de cada servidor también comprueba la licencia por separado y la guarda en ese mismo servidor.

## Obtener una licencia gratuita

1. En el panel vaya a la página «Licencia» y pulse «Copiar código de activación». Este código es el identificador de esta misma instalación del panel.
2. Abra el bot con «Abrir el bot de licencias» o desde el propio Telegram. La primera vez el bot muestra las condiciones de uso. Léalas y pulse «Acepto las condiciones». Si el bot pide unirse a un canal, únase y pulse «Ya me uní».
3. En el bot pulse «Añadir panel» y envíe el código de activación.
4. El bot pregunta la IP del servidor del panel. Envíe la IP de su servidor de Irán, la que esta guía llama `IP_IR`. No envíe la propia frase `IP_IR`.
5. El bot emite la licencia gratuita. Si el panel tiene acceso a Internet, en la página «Licencia» del panel pulse «Obtener licencia automáticamente». Si no lo tiene, copie completo el texto que envía el bot y póngalo en el cuadro «Aplicar licencia».

![Página «Licencia» con el código de activación y el botón de obtención automática](../../../assets/shots/es/license.png)

Cada cuenta de Telegram tiene solo una licencia gratuita. Si ha instalado el panel de nuevo o en otro servidor, en lugar de «Añadir panel», [transfiera la licencia](#transferir-la-licencia-a-otro-panel).

La licencia gratuita no tiene verificación en línea. Los túneles del plan gratuito funcionan incluso sin panel y sin servicio de licencias.

## Página de licencia

- **Estado de la licencia:** el plan, el identificador de la licencia, la fecha de emisión, el vencimiento y los límites con el valor usado. Para la licencia de pago también se ven «Verificación en línea hasta» y «Última renovación».
- **Código de activación:** el código que envía en el bot, y el botón «Obtener licencia automáticamente».
- **Aplicar licencia:** para el texto de la licencia gratuita, la respuesta a una solicitud manual o un código de renovación que da el soporte. La licencia nueva sustituye a la actual y el panel la envía a todos los servidores.
- **Texto de solicitud manual:** solo para la licencia de pago. [Más abajo](#cuando-no-hay-ningún-camino-al-servicio-de-licencias) se explica.
- **Licencia en los servidores:** el estado de la licencia en cada servidor.
- **Servicios en funcionamiento:** cuando el plan no incluye todos los servicios, o la licencia de pago está por terminar, aquí define el orden de los servicios. Los servicios entran en el orden de esta lista, así que suba el servicio más importante.

## Estados de la licencia

| Estado | Qué significa y qué hacer |
| --- | --- |
| Activo | La licencia es válida. |
| Inactiva | Aún no se ha registrado una licencia para este panel. Obtenga la licencia gratuita del bot. |
| Vencida | El plazo del plan de pago ha terminado y el panel y los servidores funcionan con los límites del plan gratuito. Al renovar todo vuelve. |
| Aún no es válida | Todavía no ha llegado la hora de inicio de la licencia. El panel compara esta hora con la hora del servicio de licencias, no con el reloj del servidor. Pulse de nuevo «Obtener licencia automáticamente» y, si sigue igual, escriba al soporte. |
| Invalidada | Obtenga una licencia nueva del bot. |
| No válida | La firma no es correcta, la licencia pertenece a otra instalación o el texto está dañado. Copie el texto de nuevo y completo. |

Si la licencia de pago se suspende temporalmente, el panel funciona con el plan gratuito hasta que se restablezca. Para dar seguimiento, pulse «Soporte» en el bot.

## Verificación en línea

La licencia de pago (Pro y Plus) tiene una «Verificación en línea» de 4 días. El panel consulta el servicio de licencias por sí solo cada pocos minutos y renueva la verificación en línea en silencio. Si el panel no llega directamente al servicio, pasa por uno de sus servidores que sí tiene acceso. La página «Licencia» muestra por qué vía se obtuvo la última vez.

:::tip[Un ejemplo]
La verificación en línea es como un carné de gimnasio que cada vez recibe unos 4 días de validez. El panel consulta el servicio con frecuencia y cada pocas horas se vuelve a sellar el carné. Si se corta Internet del panel, los túneles de pago siguen funcionando unos 4 días desde el último sello, es decir, al menos 3 días y unas horas. Si antes de eso vuelve la conexión, se vuelve a sellar el carné y no se corta nada.
:::

El bot no envía el texto de la licencia de pago. Después de comprar, renovar o mejorar, el panel obtiene la licencia nueva por sí solo. Para que sea más rápido, en la página «Licencia» pulse «Obtener licencia automáticamente».

La verificación en línea nunca pasa más allá del final de la suscripción. El reloj del servidor tampoco afecta, porque el panel y los servidores toman la hora de la licencia solo de la respuesta firmada del servicio.

### Cuando el panel no llega al servicio de licencias

Si la verificación en línea no se renueva, esto pasa en orden:

1. **Un día antes del final:** la página «Licencia» avisa de que, si el panel no se conecta hasta un momento determinado, los túneles de pago se pausan. Si ha activado [el aviso de Telegram](../telegram-alerts/), ese mismo aviso llega también a su propio bot.
2. **Al final de la verificación en línea:** se pausan los túneles de pago y todo lo que esté fuera del límite del plan gratuito. Los servidores hacen esto por sí solos, incluso si el panel no está disponible. Hasta que vuelva la conexión, no se crea ni se modifica ningún túnel o función de pago nuevo.
3. **Al restablecerse la conexión:** no se ha borrado nada. Todos los túneles vuelven a arrancar por sí solos.

Así que si vio el aviso, revise la conexión a Internet del servidor del panel o asegúrese de que al menos uno de sus servidores llega al servicio de licencias. Si el problema sigue, escriba al soporte en el bot.

### Después de un reinicio o una parada

Después de un reinicio (apagar y encender el servidor) o un reinicio (cerrar y volver a abrir el programa del panel o del nodo) del panel o de un servidor, los túneles de pago esperan hasta la primera verificación nueva. Si el panel tiene camino al servicio de licencias, esto tarda solo unos segundos. Los túneles del plan gratuito no esperan.

Un servidor que se reinicia cuando el panel está apagado recibe la verificación nueva solo a través del panel. Así que los túneles de pago en ese servidor esperan hasta que el panel se enciende.

### Cuando no hay ningún camino al servicio de licencias

Si ni el panel ni ninguno de sus servidores llega al servicio de licencias, la verificación en línea se puede obtener a mano:

1. En la página «Licencia», sección «Texto de solicitud manual», pulse «Crear el texto de solicitud».
2. Copie completo el texto de solicitud.
3. Si el soporte ha anunciado un corte total de Internet, envíe el texto al bot. El resto del tiempo envíelo al soporte.
4. El bot o el soporte devuelve un texto de respuesta. Póngalo en el cuadro «Aplicar licencia» de esta misma página.

Algunas notas:

- La respuesta es solo para esa solicitud y funciona hasta 3 días. No reinicie el panel antes de poner la respuesta. Si se reinició, cree un texto de solicitud nuevo.
- En un corte anunciado, el bot responde solo desde la cuenta del propietario del panel y como máximo una vez cada 3 días por licencia. Cada respuesta da 4 días de verificación en línea, así que si envía una solicitud nueva cada 3 días, los túneles de pago no se pausan.
- El panel también hace llegar la respuesta a todos sus servidores.

Si por algún motivo el soporte da un «código de renovación», póngalo también en el cuadro «Aplicar licencia».

## Un panel en cada momento

La licencia de pago funciona en cada momento solo en una copia del panel. Copiar el panel o su licencia a otro servidor no lo vuelve de pago allí. Si ese mismo panel se enciende también en otro lugar, por ejemplo con una copia de seguridad que ha restaurado en un servidor nuevo:

- **Si la copia anterior no se ha conectado al servicio de licencias durante 24 horas,** es decir, el servidor anterior está apagado, la licencia pasa automáticamente a la copia nueva. El bot avisa y su mensaje tiene el botón «No fui yo».
- **Si la copia anterior aún está conectada,** la licencia se queda en ella y el bot pregunta. Con «Quedarme con el panel nuevo» la licencia pasa a la copia nueva. La copia anterior, en su siguiente contacto con el servicio, es decir, en media hora como máximo, pausa los túneles de pago.
- **«No fui yo»:** si el traslado no fue obra suya, pulse este botón. La licencia vuelve a la copia anterior y la copia nueva ya no recibe verificación. Si pulsó el botón por error en su propio servidor, escriba al soporte.

Hasta que no ocurra uno de estos dos, la copia nueva no funciona como de pago y su página «Licencia» dice: «Esta licencia está activa en otra copia del panel».

## Transferir la licencia a otro panel

Hay dos caminos:

- **Llevar el mismo panel con una copia de seguridad:** en el servidor nuevo, primero restaure la copia de seguridad y después ejecute el instalador ([Llevar el panel a un servidor nuevo](../maintenance/#llevar-el-panel-a-un-servidor-nuevo)). El código de activación sigue igual y la licencia se traslada con la regla [Un panel en cada momento](#un-panel-en-cada-momento).
- **Transferir a una instalación nueva:** si ha instalado el panel de nuevo, el código de activación ha cambiado. En el bot pulse «Traspasar», seleccione el panel anterior, envíe el código de activación del panel nuevo y luego la IP del servidor del panel nuevo.

El límite de transferencias gratuitas cada 30 días es para la licencia gratuita 1 vez, Pro 10 veces y Plus 30 veces. Por encima de eso solo se transfieren Pro y Plus y cada vez se descuenta un costo de la cartera que el bot muestra antes de confirmar. Ninguna licencia se transfiere más de 3 veces en 24 horas.

Si transfiere una licencia de pago a un panel que no llega al servicio de licencias, el bot envía también un texto de licencia gratuita para ponerlo en marcha. Con él ponga en marcha el panel y conecte a él un servidor que tenga acceso al servicio de licencias. La licencia de pago llega automáticamente a través de ese servidor.

## Siguiente paso

Si los servidores están «Conectados» y la licencia está activa, [cree el primer túnel](../quickstart/). Para comprar y renovar, consulte [Planes y compra](../plans/).
