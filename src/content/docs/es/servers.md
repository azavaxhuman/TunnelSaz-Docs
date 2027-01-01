---
title: Gestión de servidores
description: La página de cada servidor, edición, reconexión, eliminación y acciones en lote sobre varios servidores.
---

Esta página explica las tareas diarias con los servidores que has añadido al panel. Añadir un servidor nuevo e instalar el nodo se explica en [Instalar nodo y conectar al panel](../install-node/). Después de leer esta página sabrás dónde ver el estado de cada servidor, cómo cambiar su dirección o su puerto y cómo quitar un servidor que ya no necesitas.

## Lista de servidores

La página «Servidores» muestra todos los servidores en una tabla: «Servidor», «Dirección», «Estado», «CPU», «Memoria», «Versión del nodo» y «Última conexión». El servidor donde está instalado el panel lleva la etiqueta «Nodo local».

- Usa el filtro de arriba de la tabla para cambiar entre «Todos», «Conectados» y «Sin conexión o pendientes». «En espera» significa que el servidor se añadió, pero su nodo aún no está instalado ni conectado.
- En el cuadro de búsqueda escribe el nombre o la dirección del servidor.
- El menú junto a cada fila tiene «Editar», «Conectar» y «Eliminar». Pulsa sobre la propia fila para abrir la página de ese servidor.

Si el estado de un servidor es «Inaccesible» o «Hay que volver a conectar», mira [Solución de problemas del servidor y el nodo](../troubleshooting/servers/).

## La página de cada servidor

La página de cada servidor tiene tres pestañas.

### Vista general

- **«Estado en directo»:** gráfico de CPU, memoria y velocidad de red (recepción y envío) de los últimos «2 min» o «15 min». Este gráfico se va llenando desde el momento en que abres la página y no se guarda en ningún sitio. Si sales de la página, empieza de nuevo.
- **«Túneles de este servidor»:** todos los túneles en los que este servidor es el servidor de origen o el servidor de destino.
- **La tarjeta «Actualización del nodo»:** compara la versión del nodo de este servidor con la versión que viene con el panel y actualiza el nodo con un botón. Los detalles están en [Actualización de nodos](../maintenance/#actualizar-los-nodos).
- **Aviso de cortafuegos:** si en el servidor hay un cortafuegos como `ufw` activado, el panel escribe «En el «servidor exterior» el cortafuegos ufw está activado» y muestra la lista de puertos que deben estar abiertos, con el uso de cada uno: «Conexión del panel al nodo», «Puerto del servicio» o «Canal de control del túnel». El panel no cambia el cortafuegos por su cuenta. Abre tú esos puertos.

### Especificaciones y sistema

Esta pestaña muestra las especificaciones del servidor: «Dirección», «Ubicación», «Dirección pública», «Ruta de conexión del panel» (una de «Local», «Directo», «Mediante proxy» o «Mediante configuración»), «Última conexión», «Vinculación», «Versión del nodo» y «Huella digital del certificado».

La huella digital del certificado (fingerprint) es una cadena corta que hace las veces de documento de identidad del nodo. Con ella, el panel se asegura de que habla con el mismo nodo al que se conectó la primera vez. La sección «Información del sistema» indica además el sistema operativo, el kernel, la arquitectura, la CPU, la memoria y el tiempo que lleva encendido el servidor; debajo aparecen «Discos» e «Interfaces de red».

:::caution[«El binario de este nodo no coincide con el que envió el panel»]
Si ves este aviso arriba en la página del servidor, el archivo del nodo en el servidor es distinto del archivo que envió el panel. Puede que alguien lo haya manipulado. Actualiza el nodo otra vez desde la tarjeta «Actualización del nodo», o instálalo de nuevo.
:::

### Conexión

Esta pestaña solo sirve cuando el servidor aún no está conectado o hay que volver a conectarlo. Muestra los mismos pasos de [Instalar nodo](../install-node/).

## Editar servidor

En el menú de la página del servidor, pulsa «Editar». La ventana «Editar servidor» tiene esto:

- **Nombre y dirección:** el nombre que ves en el panel y la dirección con la que el panel se conecta al servidor.
- **«Puerto del nodo»:** por defecto `28443`. Este campo solo cambia el puerto al que se conecta el panel. Si has cambiado el puerto del nodo en el propio servidor (con `sudo tunnelsaz-node port set`), escribe aquí el mismo.
- **«Ubicación del servidor (opcional)»:** «País» y «Ciudad» solo sirven para mostrar el servidor en el mapa del [Panel de control](../dashboard/). Si el propio servidor ha informado de su país, el panel lo sugiere y lo aceptas con «Usar este país».
- **«Dirección pública del servidor»:** la IP o el dominio con el que el otro servidor de cada túnel se conecta a este servidor. Si se queda vacío, se usa la dirección de arriba. Si en lugar de una IP escribes un dominio y más adelante cambia la IP del servidor, solo tienes que cambiar el registro DNS del dominio.
- **«Proxy de conexión del panel»:** solo hace falta cuando el panel no puede conectarse directamente a este servidor. Es «Tipo de proxy» o «Dirección del proxy» (un proxy que se ejecuta en el servidor del panel) o «Una configuración de Mis configuraciones» (el panel ejecuta un Xray con una de [tus configuraciones](../configs/) y se conecta a través de él). La conexión entre el panel y el nodo sigue cifrada dentro del proxy.

## Volver a conectar y nuevo comando de instalación

En el menú de la página del servidor, el servidor que aún no está conectado tiene la opción «Nuevo comando de instalación» y el servidor que ya estuvo conectado tiene la opción «Volver a conectar». Las dos crean un comando de instalación nuevo y abren la ventana de instalación.

- **«Nuevo comando de instalación»:** cuando el comando de instalación anterior ha caducado («El comando de instalación ha vencido. Crea uno nuevo.»). Cada comando de instalación vale una hora por defecto.
- **«Volver a conectar»:** cuando el servidor «Hay que volver a conectar», por ejemplo después de reinstalar el nodo o de haber movido el panel a un servidor nuevo. El comando que el panel crea esta vez lleva la opción `--force` para que el nodo deje a un lado su conexión anterior. Los túneles y los ajustes del servidor en el panel no se tocan.

Ejecuta el comando en el propio servidor como la primera vez. Los pasos están en [Instalar nodo](../install-node/#conectar-al-panel).

## Eliminar servidor

En el menú de la página del servidor, pulsa «Eliminar servidor». El panel pregunta:

> El servidor «servidor exterior» se elimina del panel. El nodo no se borra del propio servidor y, para volver a conectarlo, hay que instalarlo y conectarlo de nuevo.

Dos cosas a tener en cuenta:

- Un servidor que todavía tiene algún servicio creado no se elimina. El panel dice los nombres de esos servicios. Primero elimina esos servicios ([Gestión de servicios y túneles](../services/#eliminar-un-túnel-o-un-servicio)).
- Eliminar desde el panel no quita el nodo del servidor. Para borrar el nodo del propio servidor, mira [Desinstalación](../maintenance/#desinstalación).

## Trabajar con varios servidores a la vez

El botón «Acciones en lote» de la página «Servidores» tiene dos funciones:

- **«Sincronizar servidores»:** el panel vuelve a enviar a los servidores seleccionados el estado que tiene previsto para cada servidor (sus túneles y sus ajustes). Sirve cuando crees que un servidor no ha recibido algún cambio reciente.
- **«Eliminar servidores»:** elimina del panel los servidores seleccionados uno a uno, con la misma regla que al eliminar un solo servidor.

## Siguiente paso

Para crear túneles en tus servidores, mira [Crear el primer túnel](../quickstart/), y para editar y reiniciar túneles, [Gestión de servicios y túneles](../services/).
