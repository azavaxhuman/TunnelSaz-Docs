---
title: Instalación y actualización
description: Errores de get.sh e install.sh, descargas que se quedan colgadas, errores de firma y actualizaciones del panel o de un nodo que se quedan a medias.
sidebar:
  order: 4
---

Todos los instaladores de TunnelSaz comprueban la firma de la publicación antes de instalar y, si algo no está bien, no instalan nada. Sus mensajes están en inglés y empiezan por `error:`. Cualquier mensaje que contenga `nothing was installed` significa que el servidor no se ha tocado y que, después de arreglar el problema, puedes ejecutar otra vez el mismo comando.

## La instalación en línea (`get.sh`) da error

**Síntoma:** El comando de instalación en línea del panel termina con `error: …; nothing was installed`.

**Por qué ocurre y qué hacer:**

| Mensaje que ves | Significa | Qué hacer |
| --- | --- | --- |
| `run get.sh as root` | Has ejecutado el comando con un usuario normal. | Primero ejecuta `sudo -i` y después vuelve a ejecutar el comando. `sudo` no funciona delante de este comando de una sola línea. |
| `curl is required (apt install curl)`, o lo mismo para `tar`, `sha256sum` y `openssl` | Falta en el servidor uno de los programas necesarios. | Ejecuta el mismo comando que aparece entre paréntesis, por ejemplo `apt install openssl`. Para `sha256sum`, el propio mensaje indica `apt install coreutils`. |
| `TunnelSaz is published for amd64 and arm64 only` | El procesador del servidor es de otro tipo. | Usa un servidor con procesador `x86_64` o `aarch64`. |
| `SHA256SUMS is not signed by the TunnelSaz release key` | La lista descargada no tiene la firma oficial de TunnelSaz. | No se ha instalado nada. Vuelve a copiar el comando desde [Instalación del panel](../../install-panel/). Si vuelve a pasar, usa la [instalación sin conexión](../../install-panel/#instalación-sin-conexión) y avisa del problema a soporte. |
| `… does not match its signed SHA-256` | El archivo del paquete ha llegado incompleto o modificado. | Vuelve a ejecutar el comando. La descarga empieza de nuevo. |
| `… could not be downloaded (curl exit … after … tries, … bytes kept)` | La descarga no ha avanzado varias veces seguidas. | Mira la sección [La descarga se queda colgada](#la-descarga-se-queda-colgada). |
| `the release has no linux-amd64 panel bundle` | La publicación encontrada no tiene el paquete para este tipo de servidor. | Inténtalo de nuevo en unos minutos. Puede que la publicación aún no haya terminado de subirse. |

**Cómo saber que está bien:** Al final de la salida, el instalador escribe la dirección del panel. Mira [Instalación del panel](../../install-panel/).

## La descarga se queda colgada

**Síntoma:** En la salida de `get.sh` aparece varias veces esta línea:

```text
The download of tunnelsaz-panel-….tar.gz stopped at … bytes (curl exit 28); resuming...
```

Y puede que al final termine con `could not be downloaded`.

**Por qué ocurre:** La conexión del servidor a GitHub es lenta o se corta a mitad. En servidores de Irán pasa a menudo. `get.sh` vuelve a empezar la descarga desde donde se quedó cada vez que la velocidad se queda por debajo de 16 KB/s durante 30 segundos. Si cinco veces seguidas no avanza nada, se detiene.

**Qué hacer:**

1. Si aparece la línea `resuming...` pero el número de `bytes` crece cada vez, espera. La descarga está avanzando.
1. Si termina con error, ejecuta otra vez el comando. Recuerda que al ejecutarlo de nuevo la descarga empieza desde el principio.
1. Si el servidor no llega a GitHub, sigue la [instalación sin conexión](../../install-panel/#instalación-sin-conexión): descarga los archivos en tu ordenador y envíalos al servidor.

**Cómo saber que está bien:** Aparece una línea como `Downloaded tunnelsaz-panel-….tar.gz: … in … s.` y la instalación continúa.

## `install.sh` da error

**Síntoma:** La instalación o la actualización del panel se detiene con uno de estos mensajes.

**Por qué ocurre y qué hacer:**

| Mensaje que ves | Significa | Qué hacer |
| --- | --- | --- |
| `error: systemd is required but is not running on this server` | El servidor no tiene `systemd`. Los servidores contenedor baratos suelen ser así. | Instala Ubuntu 22.04 o posterior, o Debian 12 o posterior, en un servidor normal (VPS). |
| `error: glibc … is too old; TunnelSaz needs … or newer (Ubuntu 22.04+, Debian 12+)` | El sistema operativo del servidor es antiguo. | Actualiza el sistema operativo a Ubuntu 22.04, Debian 12 o posterior. |
| `error: less than … MB free for …` | Al disco del servidor le falta espacio. | Mira con `df -h /` cuánto espacio queda y borra archivos grandes que no uses. |
| `error: the bundle is damaged or incomplete; copy the archive to the server again and extract it anew` | El paquete que enviaste a mano al servidor está incompleto. | Vuelve a enviar el paquete y extráelo de nuevo. |
| `error: port … for the … is in use; choose another one` | Otro programa ha ocupado un puerto que necesita el panel o el nodo. | Mira con `sudo ss -ltnp` qué programa es. Páralo o da otro puerto al instalador. [Instalación del panel](../../install-panel/) tiene las opciones de puerto. |
| `error: … is installed and … is older; pass --allow-downgrade to install it anyway` | Quieres instalar una versión más antigua sobre una más nueva. | Si es a propósito, ejecuta `./install.sh --allow-downgrade`. Si no, descarga el paquete nuevo. |

**Cómo saber que está bien:** El instalador llega hasta el final y `sudo tunnelsaz-panel status` muestra la palabra `active` en la línea `Panel:`.

## El panel no arranca después de la actualización

**Síntoma:** `install.sh` escribe esto durante la actualización:

```text
warning: the upgrade to … failed; going back to …
error: rolled back to … with the database as it was before the upgrade
```

**Por qué ocurre:** La versión nueva no arrancó en este servidor. El instalador devolvió la versión anterior con la misma base de datos que había antes de la actualización. Así que el panel funciona ahora como antes y no se ha perdido nada.

**Qué hacer:** Mira el registro del panel y envía la salida a [soporte](../#pedir-ayuda):

```sh
sudo journalctl -u tunnelsaz-panel -n 100
```

Hasta que tengas respuesta, sigue con la versión anterior.

**Cómo saber que está bien:** `sudo tunnelsaz-panel status` muestra `active` en la línea `Panel:` y la misma versión anterior, y el panel se abre en el navegador.

## Error de firma en la actualización sin conexión del panel

**Síntoma:** `sudo tunnelsaz-panel update …` escribe uno de estos:

```text
error: the signature of SHA256SUMS does not verify with the TunnelSaz release key
error: tunnelsaz-panel-….tar.gz is not the file that was signed
```

**Por qué ocurre:** En el primero, `SHA256SUMS` o `SHA256SUMS.sig` no coinciden entre sí o uno de ellos es de otra publicación. En el segundo, el paquete no coincide con la lista firmada: o se transfirió incompleto o es de otra publicación.

**Qué hacer:** Vuelve a descargar los tres archivos, es decir, el paquete, `SHA256SUMS` y `SHA256SUMS.sig`, de la misma publicación y envíalos juntos a `/root` del servidor. Antes de enviarlos puedes comprobarlos en tu ordenador con [Comprobar la firma](../../install-panel/#instalación-sin-conexión).

Si aparece el mensaje `the update failed; install.sh said why above`, el error original está unas líneas más arriba. Búscalo en la tabla de [«`install.sh` da error»](#installsh-da-error).

**Cómo saber que está bien:** La actualización llega hasta el final y `sudo tunnelsaz-panel status` muestra la versión nueva en la línea `Panel:`.

## La actualización del nodo se revirtió o quedó a medias

**Síntoma:** En la tarjeta «Actualización del nodo» de la página del servidor aparece uno de estos:

- «La versión … no se inició. El nodo volvió automáticamente a ….»
- «La actualización a … no terminó. El nodo está usando ….»
- «El nodo debe estar conectado para actualizarse.»

**Por qué ocurre:** El primer mensaje significa que el nodo ejecutó la versión nueva pero no arrancó en 90 segundos, así que volvió solo a la versión anterior. El segundo significa que el nodo no pudo sustituir el archivo anterior por el nuevo, por ejemplo porque el archivo enviado cambió en ese tiempo o el disco no tenía espacio, así que no cambió nada. En los dos casos el nodo funciona con la versión que dice el mensaje y su conexión con el panel sigue en su sitio. El tercer mensaje significa que el panel ahora no llega a este servidor.

**Qué hacer:**

1. Para el tercer mensaje, mira primero [El servidor está «Inaccesible»](../servers/#el-servidor-está-inaccesible).
1. Para los dos primeros mensajes, mira el registro del nodo en ese mismo servidor:

   ```sh
   sudo tunnelsaz-node logs -n 100
   ```

1. Ejecuta la actualización una vez más. Si vuelve a revertirse, envía la salida del registro a soporte.

**Cómo saber que está bien:** La tarjeta «Actualización del nodo» dice «El nodo se actualizó a …».

## El comando de instalación del nodo da error

Los errores del comando de instalación del nodo, como una firma no válida o que el archivo del nodo no se descargue de GitHub, están en [Servidor y nodo](../servers/#el-comando-de-instalación-del-nodo-da-error).

## Siguiente paso

Si la instalación terminó pero el panel no se abre en el navegador, mira [Inicio de sesión en el panel](../login/).
