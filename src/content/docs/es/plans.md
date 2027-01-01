---
title: Planes y compra
description: Compara los tres planes Free, Pro y Plus y compra, renueva o mejora la suscripción en el bot.
---

Esta página compara los planes y explica cómo comprar, renovar o mejorar la suscripción. Después de leerla podrás elegir el plan adecuado y pagarlo.

TunnelSaz tiene tres planes: Free (gratis), Pro y Plus. Los planes de pago son mensuales (30 días) y se compran en el bot de Telegram [@Tunnelsazbot](https://t.me/Tunnelsazbot). Al escribir esta guía, Pro cuesta 3 dólares al mes y Plus 6 dólares al mes. El precio del día lo dice el propio bot y el bot también calcula el importe exacto de cada pedido.

## Comparación de planes

| | Free | Pro | Plus |
| --- | --- | --- | --- |
| Servidores, incluido el servidor donde está el panel | 2 | 10 | 30 |
| Servicios | 1 | 5 | Sin límite |
| Túneles por servicio | 2 | 5 | Sin límite |
| Puertos por servicio | 1 | 50 | Sin límite |
| Los túneles funcionan incluso sin el panel | Sí | Hasta que vence la verificación en línea | Hasta que vence la verificación en línea |
| Gráfico de tráfico y estado en directo de los servicios | Sí | Sí | Sí |
| Probar tus propias configuraciones desde cada servidor | Sí | Sí | Sí |
| Balanceo de carga entre túneles | No | Sí | Sí |
| Ruta de respaldo automática | No | Sí | Sí |
| Prueba del túnel y comprobación de estado con una configuración real | No | Sí | Sí |
| Motores especiales de Pro | No | Sí | Sí |
| Buscador de túneles | 3 veces en toda la vida del panel | Sin límite | Sin límite |
| Análisis de tráfico de cada prueba del buscador de túneles | Solo la primera ejecución | Sí | Sí |
| Buscador de túneles programado y prueba larga | No | Sí | Sí |
| Cadena de túneles | No | Hasta 5 servidores | Hasta 5 servidores |
| Límite de datos por servicio y túnel | No | Sí | Sí |
| Pasarela SOCKS(5) | No | Sí | Sí |
| Avisos y copia de seguridad en tu propio bot | Solo aviso de inicio de sesión | Sí | Sí |
| IP real del usuario | No | No | Sí |
| Administrador adicional | No | No | Sí |
| Transferencia gratuita de licencia en 30 días | 1 | 10 | 30 |

:::tip[Algunas filas de la tabla en lenguaje sencillo]
- **Cadena de túneles:** el tráfico, en lugar de pasar por un solo túnel, pasa por varios servidores seguidos, por ejemplo el servidor de Irán, luego un servidor intermedio y después el servidor extranjero ([Cadena de túneles](../chain/)).
- **IP real del usuario:** normalmente el programa del servidor extranjero no ve las IP de los propios usuarios y los ve a todos con una sola IP, la del servidor de Irán o, si la dirección objetivo es `127.0.0.1`, esa misma `127.0.0.1`. Con esta opción, en motores como Backhaul y Frp, la IP de cada usuario también llega al programa. El programa debe entender el PROXY protocol, es decir, el método que envía esta IP junto a los datos.
- **Administrador adicional:** tu compañero inicia sesión en el panel con su propia cuenta y no necesita saber tu contraseña.
:::

Los motores especiales de Pro y Plus son estos: Shift Tunnel y Xray (ambos directos e inversos), Hysteria 2, Chisel, WireGuard, AmneziaWG, IPX, WaterWall, WatTunnel, Paqet Plus, MasterDnsVPN, Slipstream y Rathole Plus. El resto de los motores también están en el plan Free.

Los túneles del plan Free funcionan sin el panel y sin el servicio de licencia. Los túneles de pago necesitan [verificación en línea](../license/#verificación-en-línea).

![Página «Mejorar plan» con tres planes y sus límites](../../../assets/shots/es/plans.png)

## Compra desde el panel

En el panel ve a «Mejorar plan» y pulsa «Pasar a Pro» o «Pasar a Plus». El bot se abre y reconoce tu panel. Si el panel aún no está registrado en el bot, el bot lo registra primero.

## Compra en el bot

1. En el bot pulsa «Comprar suscripción».
1. Elige el panel para el que es la suscripción.
1. Elige el plan. El bot crea un pedido con código, plan, duración e importe.
1. [Paga](#métodos-de-pago).

Después de confirmar el pago, el panel recibe solo la licencia nueva en unos minutos y no hace falta escribir nada. Para acelerarlo, en la página «Licencia» del panel pulsa «Obtener la licencia automáticamente».

- **Renovación:** comprar el mismo plan para un panel que ya lo tiene añade 30 días al final del período actual.
- **Mejora de Pro a Plus:** se activa en el mismo momento y la fecha de fin no cambia. Solo pagas la diferencia de los días restantes.
- **Plan inferior:** no se puede comprar un plan inferior hasta que termine el período actual.

## Métodos de pago

### Pago automático en la red

Para las redes para las que el bot muestra el botón «Pago automático», como USDT en TRC20 o BEP20, TRX y BNB:

1. Pulsa el botón de esa red. El bot da un importe exacto y una dirección, y tiene un botón de copia para ambos. Los últimos dígitos del importe son propios de este pedido y con ellos se reconoce el pago.
1. Envía **exactamente ese importe** en **esa misma red** a esa dirección. Un importe menor o mayor no se confirma automáticamente. El importe de TRX y BNB se calcula con el precio de ese momento y es válido 30 minutos. Si pasa el plazo y aún no has pagado, no envíes ese importe y pulsa el botón de nuevo.
1. Normalmente el bot encuentra el pago por sí mismo en unos minutos. Si el bot te pidió el hash después de elegir la red, o si no hay noticias 10 minutos después de pagar, envía al bot el hash de la transacción o su enlace en el explorer.

:::tip[¿Qué significan red y hash de transacción?]
Una criptomoneda puede moverse por varias redes distintas, como una mercancía que llega tanto en tren como en avión. USDT existe tanto en la red TRON (con el nombre TRC20) como en BNB Smart Chain (con el nombre BEP20). En tu monedero, al enviar, elige la misma red cuyo botón pulsaste en el bot. El dinero que va por otra red no llega a este pedido. El hash de transacción es también el número de seguimiento del pago, como el código de seguimiento de un banco. El monedero lo muestra después de enviar, y el explorer es un sitio que muestra con ese mismo número los detalles del pago.
:::

El bot comprueba el pago por sí mismo en la red y envía el resultado ahí mismo. La confirmación de la red suele tardar unos minutos. Si ya enviaste el hash y quieres ver el estado, envía el mismo hash de nuevo. Un pago que no se confirme automáticamente pasa a revisión de soporte.

### Pago con recibo

Si pagas con una red que no tiene botón automático, envía el importe a una de las direcciones que muestra el bot y manda la imagen del recibo en el bot. Si tienes el hash de la transacción, escríbelo en la descripción de la imagen. El pago se confirma después de la revisión de soporte.

### Monedero

«Monedero» muestra el saldo, el estado de la renovación automática y las últimas transacciones.

- **Recargar el monedero:** elige uno de los importes listos o «Importe personalizado» y paga como arriba.
- **Pagar desde el monedero:** al comprar, si hay saldo suficiente, pulsa «Pagar desde el monedero». La licencia se activa en el mismo momento.
- **Renovación automática:** un día antes del final de cada licencia Pro o Plus, si hay saldo suficiente, el mismo plan del mismo panel se renueva desde el monedero. Si el saldo es bajo, el bot avisa. Si recargas el monedero en los 3 días posteriores al final, se renueva entonces y el nuevo periodo empieza en ese momento.

El saldo del monedero no se puede retirar y solo se gasta en este bot. El costo de las transferencias adicionales de la licencia también se descuenta del monedero.

## Antes del final de la suscripción

Unos días antes del final, el bot avisa y la página «Licencia» muestra qué servicios quedarán después del final. Desde el momento del final, el panel y los servidores funcionan con los límites del plan gratuito y solo quedan los servicios que pusiste más arriba en la lista. Al renovar, todo vuelve.

## Notas importantes

- El dinero pagado, el importe que va a la red o dirección equivocada y el cambio de precio están todos en los [Términos de uso](../terms/).
- Si la venta de un plan está cerrada temporalmente, el bot lo dice.
- Para cualquier pregunta o problema de pago, pulsa «Soporte» en el bot. La respuesta de soporte llega en el mismo bot.

## Siguiente paso

Si aún no tienes una licencia gratuita, [cógela del bot](../license/#obtener-una-licencia-gratuita).
