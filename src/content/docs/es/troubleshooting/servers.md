---
title: Servidor y nodo
description: Servidores que están «Inaccesible», «Servicio del nodo detenido» o «Hay que volver a conectar», comandos de instalación que dan error y nodos que no arrancan después de reiniciar.
sidebar:
  order: 1
---

El estado de cada servidor se ve en la página «Servidores». Este estado indica si el panel llega al nodo de ese servidor o no. Recuerda que el panel se conecta al nodo, no al revés, y que los túneles funcionan incluso sin el panel. Así que un servidor que aparece desconectado en el panel normalmente sigue manteniendo sus túneles encendidos. Si no sabes qué es un nodo, lee primero [¿Qué es un nodo?](../../what-is-a-node/).

## El servidor está «Inaccesible»

**Síntoma:** En la página «Servidores», junto al servidor aparece «Inaccesible» y su explicación es: «El servidor no está accesible (filtro de red o servidor apagado). Es probable que los túneles sigan funcionando.»

**Por qué ocurre:**

1. El camino del servidor del panel al puerto del nodo de este servidor está cerrado. Normalmente el cortafuegos de este mismo servidor tiene cerrado el puerto del nodo, o un filtro entre los dos países lo bloquea.
1. El servidor está apagado o no tiene internet.
1. La dirección del servidor en el panel es incorrecta, o la IP del servidor ha cambiado.

**Qué hacer:**

1. En el servidor del panel ejecuta este comando. Sustituye `IP_KHAREJ` por la dirección de este servidor y `28443` por su puerto de nodo. El puerto del nodo aparece en la página de ese mismo servidor en el panel.

   ```sh
   nc -vz -w 5 IP_KHAREJ 28443
   ```

   Si ves `succeeded`, el camino está abierto. El panel comprueba los servidores una vez cada 10 segundos y se vuelve a conectar solo. Si ves `timed out`, pasa al paso 2. Si ves `refused`, el servidor está encendido pero no hay nodo en ese puerto. Mira el paso 3.

1. Entra en el servidor y comprueba su cortafuegos:

   ```sh
   sudo tunnelsaz-node firewall
   ```

   Si aparece una línea como `port 28443/tcp (node API) is not open in ufw`, ejecuta el comando que dice al final de la línea, por ejemplo:

   ```sh
   sudo ufw allow 28443/tcp
   ```

   Abrir el puerto del nodo a todos no tiene peligro, porque el nodo solo habla con un panel que tenga su propio certificado. Si el cortafuegos del servidor está en el panel del proveedor de alojamiento, abre ese puerto allí.

1. En ese mismo servidor mira si el nodo está encendido:

   ```sh
   sudo tunnelsaz-node status
   ```

   La línea `Node:` debe ser `active` y `API port:` debe ser el mismo puerto que aparece en el panel. Si no es `active`, mira la sección [«Servicio del nodo detenido»](#el-servidor-está-servicio-del-nodo-detenido).

1. Si el servidor no llega a internet ni desde dentro, o directamente no puedes entrar con `ssh`, enciende o reinicia el servidor desde el panel del proveedor de alojamiento.

1. Si la IP del servidor ha cambiado, pulsa «Editar» junto a ese servidor en el panel y escribe la dirección nueva.

**Cómo saber que está bien:** Unos 10 segundos después, el estado del servidor en la página «Servidores» pasa a «Conectados». Si no, actualiza la página.

:::note[Cuando el camino directo al servidor está cerrado]
Si un filtro entre los dos países no deja que el servidor del panel llegue directamente al puerto del nodo, el panel puede llegar a ese servidor a través de un proxy o de una configuración. Este ajuste está en la ventana «Editar» de ese mismo servidor, bajo «Proxy de conexión del panel». Si este proxy no funciona, el estado del servidor pasa a «Error de proxy».
:::

## El servidor está «Servicio del nodo detenido»

**Síntoma:** El estado del servidor es «Servicio del nodo detenido»: «El servidor está accesible, pero el servicio del nodo está detenido. Puede que los túneles sigan funcionando.»

**Por qué ocurre:** El servidor está encendido y el panel llega a él, pero el programa del nodo no se ejecuta. Normalmente alguien lo ha detenido, o no arrancó después de un error.

**Qué hacer:** En ese mismo servidor enciende el nodo y mira su registro:

```sh
sudo systemctl enable --now tunnelsaz-node
sudo tunnelsaz-node logs -n 50
```

Si en el registro ves un error con `error` que se repite una y otra vez, envía la salida a [soporte](../#pedir-ayuda).

**Cómo saber que está bien:** `sudo tunnelsaz-node status` dice `active` en la línea `Node:` y unos 10 segundos después el servidor pasa a «Conectados» en el panel.

## El servidor tiene «Hay que volver a conectar»

**Síntoma:** El estado del servidor es «Hay que volver a conectar»: «La conexión se estableció pero el nodo rechazó la autenticación (por ejemplo, el nodo se ha instalado de nuevo). Vuelve a conectar el nodo.»

**Por qué ocurre:**

1. El nodo de este servidor se ha instalado de nuevo y ya no tiene el certificado de este panel.
1. Has reinstalado el panel y no has restaurado una copia de seguridad del panel anterior. El panel nuevo no tiene la clave del panel anterior.
1. El nodo se ha conectado a otro panel.

**Qué hacer:** En la página de ese mismo servidor pulsa «Volver a conectar». El panel crea un comando de instalación nuevo que lleva `--force`. Ejecuta este comando en ese mismo servidor y después pulsa «Conectar» en el panel. Los ajustes de los túneles se quedan en el panel y el panel se los vuelve a enviar al nodo después de la conexión.

Si el nodo está conectado a otro panel, con esto ese panel pierde su acceso a este servidor.

**Cómo saber que está bien:** El estado del servidor pasa a «Conectados» y los túneles de ese servidor reciben su estado nuevo en la página «Túneles».

## El servidor tiene «Versión incompatible»

**Síntoma:** El estado del servidor es «Versión incompatible»: «La versión del nodo no es compatible con este panel. Si el nodo es más antiguo, actualízalo; si es más nuevo, actualiza el panel.»

**Por qué ocurre:** Has actualizado el panel pero el nodo de este servidor sigue en la versión anterior, o al revés, has actualizado el nodo a mano con una versión más nueva que la del panel.

**Qué hacer:** Si el panel es más nuevo, actualiza el nodo desde la página de ese mismo servidor. Mira [Actualización de nodos](../../maintenance/#actualizar-los-nodos). Si el nodo es más nuevo, actualiza el panel.

**Cómo saber que está bien:** El estado del servidor pasa a «Conectados».

## El comando de instalación del nodo ha caducado

**Síntoma:** Ves una de estas cosas:

- Debajo del comando de instalación en el panel: «El comando de instalación ha vencido. Crea uno nuevo.»
- En la terminal del servidor, después de ejecutar el comando de instalación:

  ```text
  error: the pairing token has expired; create a new install command in the panel
  ```

- Después de pulsar «Conectar» en el panel: «El token de vinculación ha vencido. Crea un comando de instalación nuevo.»

**Por qué ocurre:** Cada comando de instalación tiene una contraseña de un solo uso que solo vale hasta el plazo de «validez del comando de instalación». Por defecto es una hora. Si ejecutas el comando más tarde, o ese tiempo termina entre la instalación y pulsar «Conectar», la contraseña ya no se acepta.

**Qué hacer:** En la página «Servidores» o en la página de ese mismo servidor pulsa «Nuevo comando de instalación». Copia el comando nuevo entero, ejecútalo en ese mismo servidor y después pulsa «Conectar» en el panel sin demora.

**Cómo saber que está bien:** La terminal escribe al final `TunnelSaz node installed and listening on port 28443.` y después de «Conectar» el estado del servidor pasa a «Conectados».

## El comando de instalación del nodo da error

**Síntoma:** El comando de instalación del nodo termina en la terminal con uno de estos errores. Cualquier error que termine con `Nothing was installed.` significa que no se ha instalado nada en el servidor y que puedes ejecutar otra vez el mismo comando después de arreglar el problema.

**Por qué ocurre y qué hacer:**

| Mensaje que ves | Significa | Qué hacer |
| --- | --- | --- |
| `The openssl command is missing on this server.` | El programa `openssl` hace falta para comprobar la firma y no está en el servidor. | Ejecuta `sudo apt install openssl` y vuelve a ejecutar el comando de instalación. |
| `The node package could not be downloaded from GitHub.` | El servidor no llega a GitHub o la descarga se cortó. En servidores de Irán pasa a menudo. | Ejecuta el mismo comando otra vez y la descarga continuará desde donde se detuvo. Si sigue fallando, prueba la pestaña «Comando del panel», que toma el archivo del propio panel, o la pestaña «Sin conexión». Mira [Instalar el nodo y conectar con el panel](../../install-node/). |
| `The node package is damaged or incomplete.` | El archivo del paquete está incompleto o dañado. | Ejecuta el comando otra vez para descargar el paquete desde el principio. En la instalación sin conexión, envía de nuevo el paquete al servidor. |
| `The signature of the node file is not valid.` o `The node file is not the file that was signed.` | El archivo que ha llegado no es el archivo oficial. Puede que la descarga estuviera incompleta o que alguien lo haya cambiado por el camino. | Ejecuta el comando una vez más. Si vuelve a salir lo mismo, instala desde otra pestaña y avisa del problema a soporte. |
| `The node file is not for this server's architecture.` | En la instalación sin conexión has descargado el archivo de otra arquitectura. | En el servidor ejecuta `uname -m`. `x86_64` significa el archivo `amd64` y `aarch64` significa el archivo `arm64`. |
| `The node file's version is not the panel's version.` | El archivo del nodo no corresponde a la versión del panel. | Descarga el archivo del nodo desde la pestaña «Sin conexión» de este mismo panel, no de otro sitio. |
| `Put the node package (.tar.gz), or the node file and its signature file (.release), in this folder` | En la instalación sin conexión, el paquete del nodo no está en la carpeta donde ejecutas el comando. | Comprueba con `ls` que `tunnelsaz-node-...tar.gz` está ahí y ejecuta el comando en esa misma carpeta. |
| `error: port 28443 is already in use by another program; choose a free port with --port …` | Otro programa ha ocupado el puerto del nodo en este servidor. | En el panel pulsa «Editar» junto a ese mismo servidor, cambia el «Puerto del nodo» y después pulsa «Nuevo comando de instalación». |
| `error: systemd is required but is not running on this server` | El servidor no tiene `systemd`. Normalmente los servidores baratos basados en contenedores son así. | Pon en el servidor un Ubuntu o Debian normal, o usa otro servidor. |
| `error: this node is already paired with a panel; run install with --force to pair it again …` | Este servidor ya está conectado a un panel. | Si quieres que se conecte otra vez a este mismo panel, pulsa «Volver a conectar» en la página de ese mismo servidor. Su comando ya lleva `--force`. |

**Cómo saber que está bien:** La terminal escribe al final `TunnelSaz node installed and listening on port …`. Después pulsa «Conectar» en el panel.

## El nodo no arranca después de reiniciar el servidor

**Síntoma:** Después de reiniciar el servidor, el servidor sigue «Inaccesible» o «Servicio del nodo detenido» en el panel, o los túneles de ese servidor no funcionan.

**Por qué ocurre:**

1. Si solo están apagados los túneles del plan de pago, normalmente no hay problema. Después del reinicio estos túneles esperan la primera verificación en línea nueva, que el nodo solo obtiene a través del panel. Hasta que el panel no llegue a este servidor, no se encienden. Mira [Los túneles funcionan incluso sin el panel](../../what-is-a-node/#los-túneles-funcionan-también-sin-el-panel).
1. El servicio del nodo no está configurado para arrancar solo. Por ejemplo, alguien lo ha puesto en `disable`.
1. El nodo ha dado un error al arrancar.

**Qué hacer:** En ese mismo servidor:

```sh
sudo systemctl enable --now tunnelsaz-node
sudo journalctl -u tunnelsaz-node -b -n 50
```

El primer comando enciende el nodo y lo deja encendido también para los próximos reinicios. El segundo muestra las últimas 50 líneas del registro del nodo desde este mismo arranque. Si el servidor está «Inaccesible» en el panel, mira también la sección [El servidor está «Inaccesible»](#el-servidor-está-inaccesible).

**Cómo saber que está bien:** `sudo systemctl is-enabled tunnelsaz-node` dice `enabled`, el servidor pasa a «Conectados» en el panel y unos segundos después los túneles pasan a «Activo».

## Siguiente paso

Si los servidores están «Conectados» pero un túnel no funciona, mira [Solución de problemas de túneles](../tunnels/).
