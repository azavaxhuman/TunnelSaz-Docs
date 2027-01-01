---
title: Registros y paquete de soporte
description: Lea el registro del panel, el del nodo de cada servidor y el de cada túnel desde el propio panel y cree un paquete para el soporte.
---

Un registro (log) es un cuaderno donde cada programa escribe sus tareas y errores línea por línea, con la hora de cada uno. Cuando algo no funciona, normalmente la razón está escrita en el registro. Esta página dice dónde ver en el panel el registro de cada parte, cómo encontrar las líneas importantes y cómo crear un paquete para el soporte.

## Página «Registros»

En el menú «Registros», primero seleccione «Origen»:

- **«Panel»:** el registro del propio programa del panel. Para problemas de inicio de sesión, copia de seguridad, actualización o aviso de Telegram.
- **Un servidor:** después en «Origen del registro en el servidor» seleccione «Programa del nodo» para verlo (conexión al panel, actualización del nodo, estado de los túneles y cambios) o «Túnel» (salida del motor de ese túnel en este mismo servidor).

Los registros no se guardan en ningún lugar y se leen en ese momento del servidor. Por eso el registro de un servidor que ahora no está conectado al panel no se ve y el panel dice «No se puede acceder a este servidor ahora mismo». En este caso lea el registro en el propio servidor ([Ver los registros de ambos servidores](../troubleshooting/#ver-el-registro-de-los-dos-servidores)).

## Encontrar la línea importante

- **«Líneas»:** cuántas líneas del final del registro mostrar: 200, 500, 1000 o 2000.
- **«Intervalo de tiempo»:** «Últimos 15 minutos» hasta «Últimas 24 horas», o «Todos los registros disponibles».
- **«Filtro de registros»:** en modo «Todos» se ven todas las líneas. Al pulsar uno de los niveles «Error», «Advertencia», «Información» y «Depuración» solo queda ese nivel, y luego puede marcar también otros niveles. Por ejemplo, «Error» y luego «Advertencia» deja fuera la mayoría de las líneas normales.
- **«Buscar»:** escriba una palabra como `error`, el nombre de un servicio o un número de puerto. La búsqueda es solo en las líneas que ya están cargadas en ese momento.

El registro es en vivo y las líneas nuevas se añaden solas. Si quiere leer una línea con calma, pulse «Pausar». Las líneas que llegan durante ese tiempo se guardan y se muestran con «Reanudar». «Descargar texto» descarga estas mismas líneas como un archivo de texto.

El registro de cada túnel también se puede ver desde la tarjeta de ese túnel en la página «Túneles» (botón «Registros»). Allí pasa entre «Servidor de origen» y «Servidor de destino». Lea el registro de los dos lados, porque el error normalmente se ve solo en un lado.

:::note[Administrador con el rol «Lector»]
Un administrador cuyo rol es «Lector» ve los registros solo cuando el propietario del panel le ha activado «Puede ver los registros» ([Administradores](../panel-admins/)). Si no, la página dice «Su rol es «Lector»».
:::

## Paquete de soporte

Si el soporte pide un archivo de registro para encontrar el problema, no hace falta juntar los registros uno por uno. Al final de la página «Registros» está la sección «Paquete de soporte»:

1. Si el soporte lo ha pedido, active «Incluir direcciones de servidores». En modo normal, en lugar de la dirección y el dominio se escribe el nombre del servidor.
1. Pulse «Crear y descargar paquete de soporte». Se descarga un archivo comprimido (zip).
1. Envíe este archivo en el bot [@Tunnelsazbot](https://t.me/Tunnelsazbot) con «Soporte».

Este paquete tiene las versiones, el estado de los servidores y los servicios y los registros recientes. No contiene tokens, claves, contraseñas, psk ni enlaces de configuración, y el panel no lo envía a ningún lugar por sí solo. El panel mantiene el paquete por debajo de 20 megabytes, así que normalmente se envía en el bot. Si el panel dijo que el paquete superó los 20 megabytes incluso sin los registros de los servidores, escriba eso mismo al soporte en el bot. Solo el propietario del panel puede crear este paquete.

## Siguiente paso

Para entender por el mensaje del panel dónde está el problema, consulte [Solución de problemas](../troubleshooting/).
