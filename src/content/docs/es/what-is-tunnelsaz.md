---
title: ¿Qué es TunnelSaz?
description: Averigua qué hace TunnelSaz, de qué piezas está hecho y qué necesitas para empezar.
---

Esta página explica qué es TunnelSaz y de qué piezas está hecho. Después de leerla sabrás qué necesitas para empezar y desde qué página continuar.

## Respuesta corta

TunnelSaz es un programa que lleva el tráfico de los usuarios de un servidor a otro por un túnel. El tráfico es todo el dato que va y vuelve entre el usuario y el programa, como la página de un sitio que abre. Todo el trabajo, desde crear el túnel hasta ver su estado, se hace desde una página web llamada panel.

## Una comparación: dos edificios y un pasillo

Imagina dos edificios en dos lados de la ciudad. Los invitados entran por la puerta del primer edificio, pero la persona que deben ver está en el segundo edificio. TunnelSaz crea un pasillo privado entre estos dos edificios. El invitado entra por la puerta del primer edificio, pasa por el pasillo y llega a la sala correcta en el segundo edificio. La respuesta también vuelve por el mismo pasillo.

En esta comparación, los edificios son tus servidores, en el primer edificio hay un puerto y el pasillo es el túnel. El resto de esta página sigue con estos mismos dos edificios.

## Ejemplo: servidor de Irán y servidor extranjero

Todas las páginas de esta guía tienen un ejemplo:

- «servidor de Irán» con la dirección `IP_IR`. El panel está instalado en este mismo servidor.
- «servidor extranjero» con la dirección `IP_KHAREJ`. En él funciona un programa que responde en el puerto `8080`, por ejemplo un sitio o cualquier otro programa al que los usuarios deban llegar desde Irán.

:::tip[¿Qué significan `IP_IR` y `IP_KHAREJ`?]
Estas dos direcciones no son reales. Donde las veas, pon en su lugar la IP de tus propios servidores. La IP es el número de cada servidor en internet, como la placa de una casa. La mayoría tiene cuatro números separados por puntos (IPv4). IPv6 es más larga y se escribe con `:`. La empresa a la que compraste cada servidor escribió su IP en el correo de compra o en el panel de tu cuenta.

Donde veas `IP_IR` en la guía, pon la IP de tu propio servidor de Irán, y donde veas `IP_KHAREJ`, la IP de tu propio servidor extranjero. Nunca ejecutes un comando con `IP_IR` en sí, porque ese servidor no existe y el comando da error.
:::

:::tip[¿Qué es un puerto?]
Cada servidor tiene miles de puertas, y cada una tiene un número. A estas puertas se les llama puertos (port) y cada programa espera detrás de una de ellas. «El programa responde en el puerto `8080`» significa que ese programa está sentado detrás de la puerta número `8080` del servidor extranjero. Por eso la dirección completa de un programa es una IP y un puerto juntos: `IP_IR:18080` significa el servidor de Irán, puerta número `18080`.
:::

<figure style="max-width:640px;margin-inline:auto">
<svg viewBox="0 0 640 170" role="img" aria-label="El usuario se conecta al puerto 18080 del servidor de Irán, el tráfico va por el túnel al servidor extranjero y llega a la aplicación en el puerto 8080." style="width:100%;height:auto;font-family:inherit" fill="none" stroke="currentColor" stroke-width="2">
  <defs><marker id="ts-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor" stroke="none"/></marker></defs>
  <rect x="20" y="40" width="150" height="90" rx="12"/>
  <rect x="250" y="40" width="190" height="90" rx="12"/>
  <rect x="520" y="62" width="100" height="46" rx="23"/>
  <path d="M520 85 H444" marker-end="url(#ts-arrow)"/>
  <path d="M170 75 H250 M170 95 H250" stroke-width="3"/>
  <g fill="currentColor" stroke="none" text-anchor="middle" font-size="15">
    <text x="570" y="90">Usuario</text>
    <text x="345" y="68">Servidor de Irán</text>
    <text x="345" y="92" font-size="12" direction="ltr">IP_IR:18080</text>
    <text x="345" y="115" font-size="12">Panel + nodo</text>
    <text x="210" y="64" font-size="13">Túnel</text>
    <text x="95" y="68">Servidor extranjero</text>
    <text x="95" y="92" font-size="12" direction="ltr">IP_KHAREJ</text>
    <text x="95" y="115" font-size="12">Nodo + aplicación (8080)</text>
  </g>
</svg>
</figure>

El camino de una solicitud es este:

1. El usuario se conecta al puerto de entrada `18080` del servidor de Irán. Esta es la misma puerta del primer edificio.
1. TunnelSaz en el servidor de Irán toma esa conexión y la envía al servidor extranjero por el túnel.
1. TunnelSaz en el servidor extranjero entrega los datos al programa en el puerto objetivo `8080`.
1. La respuesta del programa vuelve por el mismo túnel al servidor de Irán y después al usuario.

El usuario solo ve la dirección del servidor de Irán y no necesita instalar nada.

El panel da a estos dos servidores el nombre de su rol: el servidor de Irán es el «Servidor de origen», porque los usuarios se conectan a él, y el servidor extranjero es el «Servidor de destino», porque ahí está el programa. Los dos nombres aparecen en el formulario de creación del túnel.

## Tres piezas: panel, nodo y motor

**Panel (panel)** es la página web desde la que lo gestionas todo. En nuestro ejemplo está instalado en el servidor de Irán y lo abres con el navegador. En el panel añades los servidores, creas túneles y ves el estado de todo. En nuestra comparación, el panel es la oficina del director que decide qué puerta y qué pasillo hay.

**Nodo (node)** es un programa pequeño que se instala en cada servidor. Cuando pulsas «Añadir servidor» en el panel, el panel te da el comando de instalación del nodo. El instalador del panel también pone un nodo en su propio servidor. El nodo ejecuta las órdenes del panel y mantiene encendidos los túneles. El nodo es el conserje de cada edificio. Cada servidor que tiene nodo aparece en la página «Servidores» del panel.

**Motor (engine)** es el programa que crea el túnel en sí, como Rathole o GOST. El nodo ejecuta el motor en los dos servidores. El motor son los materiales y el método de construcción del pasillo.

**Servicio (service)** es ese mismo programa que llevas a los usuarios con el túnel, como el programa del puerto `8080` en nuestro ejemplo. Cada servicio tiene al menos un túnel. En el panel, el formulario «Crear túnel» crea un servicio con su primer túnel.

## ¿Por qué varios motores?

Cada motor lleva el tráfico de una forma distinta entre los dos servidores. En una ruta uno es más rápido y en otra ruta otro es más estable. Por eso TunnelSaz tiene varios motores y varias herramientas para elegir entre ellos:

- **Buscador de túneles** prueba varios motores y métodos de transporte entre tus dos servidores y muestra cuál funciona. Mira [Buscador de túneles](../tunnel-finder/).
- **Prueba de rendimiento** (con este mismo nombre en el panel) mide la velocidad, la latencia y la estabilidad de los túneles para que te quedes con el mejor. Su funcionamiento está en la página [Medir velocidad y estabilidad](../performance/).
- **Ruta de respaldo automática** guarda varios túneles para un servicio en los planes de pago. Un túnel lleva el tráfico y, si deja de funcionar, el nodo del servidor de Irán lleva el tráfico al siguiente túnel operativo, incluso cuando el panel está apagado. Mira [Ruta de respaldo automática](../failover/).
- **Balanceo de carga entre varios túneles** usa a la vez todos los túneles operativos de un servicio y reparte entre ellos las conexiones nuevas de los usuarios. Mira [Balanceo de carga entre varios túneles](../load-balancing/).

La diferencia entre los motores está en [Tipos de túnel y elección del motor](../engines/).

## Licencia

El panel no ejecuta ningún túnel sin licencia (license). La licencia gratuita la obtienes en el bot de Telegram de TunnelSaz, [@Tunnelsazbot](https://t.me/Tunnelsazbot), y es suficiente para un servicio sencillo. Los planes de pago Pro y Plus tienen límites más altos y más opciones. Los túneles gratuitos funcionan incluso cuando el panel está apagado. Los túneles de pago solo funcionan mientras tengan una «Verificación en línea» válida. El servicio de licencias es un servidor de TunnelSaz que emite las licencias. Cada verificación en línea tiene 4 días de validez y el panel la renueva solo cada pocos minutos desde el servicio de licencias. Los detalles están en [Licencia y verificación en línea](../license/).

## Qué no hace TunnelSaz

- No es una aplicación de VPN para el teléfono o la computadora. TunnelSaz se instala en los servidores, no en el dispositivo del usuario.
- No da servidores. Los servidores los consigues tú mismo de una empresa de alojamiento.
- No funciona con un solo servidor. Necesitas al menos dos servidores, uno para el servidor de origen y otro para el servidor de destino. En nuestro ejemplo estos dos son el servidor de Irán y el servidor extranjero.

## Paso siguiente

Si tienes dos servidores Linux, empieza por [Inicio rápido](../getting-started/).
