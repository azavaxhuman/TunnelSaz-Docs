---
title: Solución de problemas
description: Primero averigua qué parte falla y después ve a la página de ese problema.
---

Esta página te ayuda a averiguar qué parte tiene el problema: servidores, túnel, ruta de respaldo y balanceo de carga, instalación, inicio de sesión en el panel o licencia. Cada página de este grupo tiene cuatro secciones para cada problema: síntoma, por qué pasa, qué hacer, y cómo saber que quedó bien.

## ¿Por dónde empezar?

| Qué ves | Página |
| --- | --- |
| Un servidor en la página «Servidores» está «Inaccesible», «Servicio del nodo detenido» o «Hay que volver a conectar», o el comando de instalación del nodo da error | [Servidores y nodo](./servers/) |
| Un túnel está «Iniciando», da «Error», tiene «Puerto ocupado», está «Desconectado» o muestra «No se puede acceder a la dirección objetivo», o el túnel está operativo pero el usuario no se conecta | [Túnel](./tunnels/) |
| El servicio cambia de túnel una y otra vez, el cambio quedó «Revertido» o un túnel quedó fuera del balanceo de carga | [Respaldo y balanceo de carga](./failover/) |
| `get.sh`, `install.sh`, la actualización del panel o del nodo da un error de firma o de descarga | [Instalación y actualización](./install/) |
| La página del panel no abre o no puedes entrar | [Inicio de sesión en el panel](./login/) |
| Un túnel no arranca y la página «Licencia» tiene una advertencia | [Licencia](./license/) |

:::tip[¿Cómo sé si un servidor llega al puerto de otro servidor?]
En estas páginas usamos mucho este comando. Ejecútalo en el servidor que inicia la conexión. Cambia `IP_KHAREJ` por la IP del servidor contrario y `28443` por el puerto que quieres comprobar.

```sh
nc -vz -w 5 IP_KHAREJ 28443
```

Si ves `succeeded` u `open` en la salida, el camino está abierto. `timed out` significa que algo en el camino impide la conexión: un firewall o un filtro. `refused` significa que llegaste al servidor pero no hay ningún programa detrás de ese puerto. Si `nc` no está instalado, ejecuta primero `sudo apt install netcat-openbsd`. Este comando solo comprueba TCP y no da una respuesta fiable para un puerto UDP.
:::

## Ver el registro de los dos servidores

El registro es un cuaderno donde cada programa apunta lo que hace y sus errores. En la página «Túneles», abre los detalles del servicio y pulsa «Registros» en la tarjeta del túnel, o mira el registro de cada parte en el menú «Registros» ([Registros y paquete de soporte](../logs/)). El registro del servidor de origen y el del servidor de destino están separados y hay que leer los dos, porque el error suele verse solo en un lado. Apunta la hora del error junto al mensaje que ves en el panel.

El registro del propio nodo de cada servidor se ve en ese mismo servidor con este comando:

```sh
sudo tunnelsaz-node logs -n 50
```

Si necesitas enviar una salida o una foto a alguien, antes de enviarla tapa contraseñas, tokens, IP y datos de clientes.

## Pedir ayuda

Si el problema no se resuelve, pulsa «Soporte» en el bot [@Tunnelsazbot](https://t.me/Tunnelsazbot) y escribe el problema. También puedes enviar una foto o un archivo de hasta 20 megabytes. Si Soporte pide el archivo de registro, el propietario del panel crea en la página «Registros» un paquete de soporte que incluye las versiones, el estado de los servidores y los servicios y los registros recientes. El panel mantiene el paquete por debajo de 20 megabytes, así que normalmente se envía de esta manera. Si el panel dice que el paquete superó los 20 megabytes incluso sin los registros de los servidores, escribe eso mismo a Soporte en el bot.

## Paso siguiente

Si la conexión está establecida pero la velocidad o la estabilidad tienen problemas, mira [Medir velocidad y estabilidad](../performance/).
