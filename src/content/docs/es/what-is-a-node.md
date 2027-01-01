---
title: ¿Qué es un nodo?
description: El nodo es el programa de TunnelSaz en cada servidor, que ejecuta los túneles y los mantiene operativos, incluso cuando el panel está apagado.
---

El nodo (node) es el programa pequeño de TunnelSaz que se instala en cada servidor y ejecuta los túneles en ese mismo servidor. Después de leer esta página sabrás qué hace el nodo, por qué los túneles funcionan incluso sin el panel y en qué se diferencia el puerto del nodo del puerto de control. Su instalación está en [Instalar el nodo y conectar con el panel](../install-node/).

## Panel, nodo y motor

TunnelSaz tiene tres partes:

- **Panel** es la página que abres en el navegador. Tú tomas las decisiones en el panel: qué túnel, con qué motor, en qué puerto.
- **Nodo** está en cada servidor y hace el trabajo. Guarda en el disco de ese mismo servidor los ajustes que envía el panel y enciende, apaga y mantiene operativos los motores.
- **Motor** (engine) es el programa que crea el túnel en sí, como Rathole o GOST. El nodo ejecuta cada extremo de cada túnel como un programa aparte en `systemd`.

Es como un restaurante: el panel es el mostrador de pedidos, el nodo es el jefe de cocina de cada cocina y los motores son los fogones. El pedido se registra una vez y después cada cocina mantiene la comida lista por su cuenta.

El servidor del panel también tiene su propio nodo. Al instalar el panel en el servidor de Irán, se instala también el nodo de ese mismo servidor y se conecta al panel. Así que en la página «Servidores» hay al principio un servidor, y para cada servidor más, como el servidor extranjero, instalas un nodo aparte.

<figure style="max-width:640px;margin-inline:auto">
<svg viewBox="0 0 640 220" role="img" aria-label="El panel en el servidor de Irán se conecta al nodo de cada servidor por el puerto del nodo. Los motores de los dos servidores crean el túnel entre sí por el puerto de control." style="width:100%;height:auto;font-family:inherit" fill="none" stroke="currentColor" stroke-width="2">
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
    <text x="500" y="42" font-size="15">Servidor de Irán</text>
    <text x="140" y="42" font-size="15">Servidor extranjero</text>
    <text x="535" y="75">Panel</text>
    <text x="500" y="132">Nodo</text>
    <text x="500" y="174" font-size="12">Motor (un lado del túnel)</text>
    <text x="140" y="132">Nodo</text>
    <text x="140" y="174" font-size="12">Motor (el otro lado del túnel)</text>
    <text x="330" y="66" font-size="12">Puerto del nodo</text>
    <text x="320" y="160" font-size="12">Túnel por el puerto de control</text>
  </g>
</svg>
</figure>

## Los túneles funcionan también sin el panel

El nodo guarda todos los ajustes de los túneles en el disco de su servidor y cada extremo de cada túnel es un programa aparte. Así que si el panel se apaga, no llega al servidor o incluso se borra, los túneles siguen encendidos. El panel solo hace falta para cambiar algo, ver el estado y enviar avisos.

Hay una excepción: los túneles de plan de pago dependen de la [verificación en línea de la licencia](../license/) y el nodo solo recibe esa verificación a través del panel. Si el panel está apagado, los túneles de pago funcionan hasta el final de la última verificación en línea, es decir hasta 4 días. Los túneles del plan gratuito no esperan ninguna verificación.

## La salud de los túneles y los cambios son trabajo del nodo

El nodo del servidor de origen mide cada pocos segundos la salud de sus propios túneles. Si el servicio tiene [ruta de respaldo automática](../failover/) o [balanceo de carga](../load-balancing/), el propio nodo cambia el túnel o saca de la carga el túnel averiado. El panel solo muestra el resultado y envía el mensaje de Telegram. Así que estas tareas siguen también con el panel apagado.

## Puerto del nodo y puerto de control

No confundas estos dos:

| | Puerto del nodo | Puerto de control |
| --- | --- | --- |
| ¿Quién se conecta? | El panel, al nodo de cada servidor | El motor de un extremo del túnel, al motor del otro extremo |
| ¿Para qué? | Enviar ajustes y recibir el estado | Crear el túnel en sí |
| ¿Cuántos? | Uno por servidor, por defecto `28443` | Uno por túnel, en el formulario «Crear túnel» |
| ¿Dónde se cambia? | En «Opciones avanzadas» al «Añadir servidor», o con `tunnelsaz-node port set` | En el formulario de creación o edición de ese mismo túnel |

El panel se conecta al nodo, no al revés. Así que el servidor de Irán debe llegar al puerto del nodo del servidor extranjero. Si hay un firewall entre los dos servidores, abre el puerto del nodo para la IP del servidor del panel.

## ¿Cómo hablan de forma segura el nodo y el panel?

- **Comando de instalación:** el panel crea para cada servidor un token de un solo uso con fecha de caducidad. El token es como una llave de un solo uso en la entrada del edificio: solo funciona una vez y se borra después de la conexión. La contraseña del token en sí nunca se envía por la red. El panel y el nodo solo se demuestran uno a otro que ambos la tienen.
- **Después de la conexión:** el panel firma un certificado para cada nodo y el nodo solo habla con el panel cuyo certificado coincide con esa misma firma. Toda la comunicación va cifrada (TLS). Si otra persona encuentra el puerto del nodo, el nodo no le responde.
- **Firma de las versiones:** el nodo solo instala o actualiza un archivo que tenga la firma de la publicación oficial de TunnelSaz, y comprueba los motores antes de instalarlos con su hash registrado.

## Si se pierde el servidor del panel

Los túneles siguen encendidos en los servidores, con la misma excepción del plan de pago que dijimos arriba. Restaura el panel desde la [copia de seguridad](../maintenance/#restauración) en un servidor nuevo. La copia de seguridad tiene la clave con la que el panel firma los nodos, así que los nodos se conectan al panel nuevo sin instalarse otra vez. Sin la copia de seguridad, esta clave se pierde y hay que instalar y conectar cada nodo de nuevo. Por eso guarda la copia de seguridad en un lugar seguro fuera del servidor del panel.

## Si el nodo se reinicia

Después de reiniciar el servidor, `systemd` enciende por su cuenta el nodo y todos los túneles, y el nodo lee los ajustes del disco. No hace falta hacer nada. Solo los túneles de plan de pago esperan la primera verificación en línea nueva, que llega a través del panel. Si el panel está encendido, esto tarda unos segundos. Si el panel está apagado, esperan hasta que el panel se encienda.

## Tareas diarias con el nodo

- **Actualización:** los nodos se actualizan desde la página de cada servidor en el panel. Con el plan gratuito, los túneles siguen encendidos. Con el plan de pago, los túneles de ese servidor se cortan unos segundos y después vuelven solos. Mira [Actualizar los nodos](../maintenance/#actualizar-los-nodos).
- **Consola `tunnelsaz-node`:** en cada servidor, `sudo tunnelsaz-node` abre el menú de estado, puerto, registro, reinicio, actualización desde archivo y comprobación del firewall. Mira [Consola del nodo](../install-node/#consola-del-nodo).
- **«Volver a conectar»:** si el nodo de un servidor se averió o se instaló de nuevo, en la página de ese mismo servidor, «Volver a conectar» crea un comando de instalación nuevo que conecta otra vez el nodo al panel. Mira [Gestión de servidores](../servers/#volver-a-conectar-y-nuevo-comando-de-instalación).
- **Eliminar:** «Eliminar servidor» en el panel solo quita el servidor del panel. El nodo en sí se borra con `tunnelsaz-node uninstall` en ese mismo servidor. Mira [Desinstalar](../maintenance/#desinstalación).

## Paso siguiente

Ahora [instala el nodo en el servidor extranjero y conéctalo al panel](../install-node/).
