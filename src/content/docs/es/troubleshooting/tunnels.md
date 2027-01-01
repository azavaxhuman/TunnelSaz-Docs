---
title: Túnel
description: Un túnel que se queda en «Iniciando», da «Error» o «Puerto ocupado», está «Desconectado» o no ve la dirección objetivo, y un túnel operativo al que el usuario no se conecta.
sidebar:
  order: 2
---

En la página «Túneles», abre los detalles de un servicio. La tarjeta de cada túnel muestra dos cosas por separado:

- **Estado de ejecución** en el servidor de origen y en el servidor de destino: «Activo», «En espera», «Iniciando», «Error», «Puerto ocupado» o «En pausa». Esto dice si el programa del túnel está encendido en ese servidor o no.
- **Estado de salud:** «Operativo», «Desconectado», «No se puede acceder a la dirección objetivo», «Comprobando» o «Estado sin medir». Esto dice si el tráfico pasa de verdad por el túnel y llega a la dirección objetivo o no.

Un túnel puede estar «Activo» pero «Desconectado». Es decir, el programa está encendido, pero los dos extremos del túnel no se encuentran. Por eso primero mira cuál de los dos tiene el problema.

Si en la tarjeta aparece «El túnel no pudo iniciarse en el servidor:», el texto en inglés que hay debajo es el error del propio servidor. Ese texto suele ser la pista más precisa. «Ver registro» o «Registros» en el menú de la tarjeta muestra el registro de ese mismo túnel en los dos servidores.

## El túnel se queda en «Iniciando»

**Síntoma:** el estado del túnel en uno de los dos servidores se queda en «Iniciando» más de uno o dos minutos.

**Por qué pasa:** «Iniciando» significa que el nodo encendió el programa del túnel, pero el trabajo de arranque todavía no terminó. En la mayoría de los túneles esto dura solo uno o dos segundos. Los túneles que antes de arrancar crean algo en el núcleo de Linux, como GRE e IPIP, o que antes de arrancar ponen su propia regla de firewall, tardan un poco más. Si esta etapa se atasca, el túnel se queda aquí. Si el programa del túnel se cierra y se vuelve a encender una y otra vez, el estado pasa a «Error», no a «Iniciando».

**Qué hacer:**

1. En el menú de la tarjeta del túnel, pulsa «Actualizar estado». Puede que el estado nuevo todavía no haya llegado.
1. Mira el registro del túnel con «Registros». Si hay un error, sigue ese error.
1. Pulsa «Reiniciar» en el menú de la tarjeta y elige el mismo servidor en el que el túnel está atascado. Reiniciar no cambia ningún ajuste y solo vuelve a ejecutar el programa del túnel.
1. Si sigue atascado, mira en ese mismo servidor el estado de los programas de TunnelSaz:

   ```sh
   systemctl list-units 'tunnelsaz-*' --all
   ```

   Cada túnel tiene una línea `tunnelsaz-tunnel-…`. La línea que tiene `activating` en la tercera columna es ese túnel atascado. Envía esta salida a [Soporte](../#pedir-ayuda).

**Cómo saber que quedó bien:** el estado del túnel en los dos servidores pasa a «Activo» o «En espera».

## El túnel da «Error»

**Síntoma:** el estado del túnel en uno de los dos servidores es «Error» y en la tarjeta aparece «El túnel no pudo iniciarse en el servidor:».

**Por qué pasa:**

1. El programa del túnel se enciende y se cierra de inmediato. El nodo lo vuelve a encender cada 2 segundos y, mientras siga cerrándose, el estado se queda en «Error». La causa suele estar en el registro del túnel: un ajuste que no cuadra con el servidor, por ejemplo una dirección IPv6 en un servidor que no tiene IPv6.
1. El archivo del motor en el servidor no coincide con el archivo registrado y el nodo no lo ejecuta.
1. En el servidor ya existe un programa con el mismo nombre de servicio del túnel que TunnelSaz no creó. El nodo no lo toca y el texto del error es este: `tunnelsaz-tunnel-… exists and is not managed by TunnelSaz`.

**Qué hacer:**

1. Lee el texto del error de la tarjeta y el registro del túnel.
1. Si el error es sobre un ajuste, pulsa «Editar este túnel» en la tarjeta y corrige ese ajuste.
1. Si el error es sobre el archivo del motor, significa que el archivo del motor en el servidor cambió. No sustituyas nada por tu cuenta y envía el texto del error a [Soporte](../#pedir-ayuda).
1. Si el error es `not managed by TunnelSaz`, borra ese servicio antiguo del servidor. Si no sabes de dónde salió, pregunta a Soporte antes de borrarlo.

**Cómo saber que quedó bien:** el estado pasa a «Activo» y el texto del error desaparece de la tarjeta.

## «Puerto ocupado»

**Síntoma:** el estado del túnel es «Puerto ocupado». En la tarjeta aparece un error como este:

```text
port 8080/tcp is in use by another program
```

Si el aviso de Telegram está activado, también llega un mensaje como este: «Túnel 1 (rathole/tcp): otro programa ocupa el puerto 8080.»

**Por qué pasa:** el nodo prueba los puertos de cada túnel antes de encenderlo. Si otro programa en el mismo servidor ocupa uno de esos puertos, no enciende el túnel. Ese puerto puede ser uno de los puertos del servicio en el servidor de origen, o el puerto de control del túnel. El otro programa suele ser uno de estos:

1. Otro servidor web o panel que usa el mismo puerto, por ejemplo nginx en `443`.
1. Un túnel o programa que creaste con otra herramienta antes de TunnelSaz y que sigue encendido.
1. Otro servicio de este mismo panel que tiene ese mismo puerto.

Si el error es `address … is not on this server`, el problema no es el puerto. Significa que la dirección que diste para escuchar no existe en este servidor.

**Qué hacer:**

1. Mira en ese mismo servidor qué programa ocupa el puerto. Cambia `8080` por el número del error:

   ```sh
   sudo ss -ltnup 'sport = :8080'
   ```

   La última columna muestra el nombre del programa, por ejemplo `users:(("nginx",pid=812,fd=6))`. Si la salida solo tiene la línea de encabezado, ahora mismo nadie ocupa el puerto y el túnel se encenderá solo en su próxima comprobación.

1. Elige una opción: apaga ese programa o cambia el puerto en TunnelSaz. Los puertos del servicio se cambian en la ventana «Editar servicio» y el puerto de control en «Editar túnel».

**Cómo saber que quedó bien:** el nodo lo vuelve a intentar cada 30 segundos. Así que como mucho unos 30 segundos después de liberarse el puerto, el túnel pasa solo a «Activo». Si tienes prisa, pulsa «Actualizar estado».

## El túnel está «Desconectado»

**Síntoma:** el estado de ejecución en los dos servidores es «Activo», pero la salud del túnel es «Desconectado». Debajo aparece esta explicación:

> El servidor de origen «…» envía un mensaje cada 5 segundos al servidor de destino «…» por el túnel y no recibe respuesta. Mira el registro del túnel en los dos servidores.

Y a veces también aparece la línea «Último error … al conectar a …».

**Por qué pasa:** los dos extremos del túnel no se encuentran. Es decir, el programa de un lado no puede conectarse al puerto de control del otro, o se conecta pero el tráfico se pierde por el camino. Por orden de probabilidad:

1. **El puerto de control no está accesible.** El firewall del servidor que tiene abierto el puerto de control lo cerró, o el filtro entre los dos países bloquea ese puerto o ese protocolo. En un túnel directo el puerto de control está abierto en el servidor de destino, y en un túnel inverso en el servidor de origen. La tarjeta del túnel muestra su número debajo de «Puerto de control».
1. **El protocolo está bloqueado.** El puerto está abierto, pero la red bloquea este tipo de tráfico. Por ejemplo, UDP está limitado en algunas rutas y los túneles QUIC, KCP, Hysteria y WireGuard lo necesitan.
1. **Los ajustes de los dos lados no coinciden.** Por ejemplo, después de «Nueva clave», uno de los dos servidores todavía no recibió el ajuste nuevo, porque en el panel está «Inaccesible».

**Qué hacer:**

1. Mira si los dos servidores están «Conectados» en la página «Servidores». Si no, mira primero [Servidores y nodo](../servers/).
1. Desde el servidor que inicia la conexión, comprueba el puerto de control. Cambia `2333` por el puerto de control del túnel.

   En un túnel directo, ejecútalo en el servidor de origen (Irán) y cambia `IP_KHAREJ` por la dirección del servidor de destino:

   ```sh
   nc -vz -w 5 IP_KHAREJ 2333
   ```

   En un túnel inverso, ejecútalo en el servidor de destino (extranjero) y cambia `IP_IR` por la dirección del servidor de origen:

   ```sh
   nc -vz -w 5 IP_IR 2333
   ```

   `timed out` significa que el camino está cerrado. Este comando solo da una respuesta correcta para un puerto de control TCP.

1. En el servidor que tiene abierto el puerto de control, mira el firewall. Si ufw está activado, abre el puerto. Para un puerto de control UDP, escribe `udp` en lugar de `tcp`:

   ```sh
   sudo ufw allow 2333/tcp
   ```

   La página de ese servidor en el panel, cuando hay un firewall activado, muestra un cuadro con el título «En «…» el firewall … está activo» y enumera todos los puertos que hay que abrir. El panel no cambia el firewall por su cuenta.

1. Si el puerto está abierto y sigue desconectado, puede que el filtro bloquee este tipo de túnel. Con el [Buscador de túneles](../../tunnel-finder/) prueba varios tipos de túnel entre estos mismos dos servidores y añade al servicio el túnel que funcione.

**Cómo saber que quedó bien:** después de 2 respuestas correctas seguidas, es decir unos 10 segundos, la salud del túnel pasa a «Operativo».

## «No se puede acceder a la dirección objetivo»

**Síntoma:** el túnel está «Activo» pero su salud es «No se puede acceder a la dirección objetivo». La explicación es esta:

> El servidor de destino «…» se conecta a … cada 5 segundos y no recibe respuesta. El túnel en sí está conectado; mira si el programa de destino está encendido y si hay camino desde el servidor de destino hasta esta dirección.

Si la dirección objetivo está en el propio servidor de destino, el panel suele indicar también la causa: o ningún programa escucha en ese puerto, o el programa solo escucha en otra dirección. Corrige la dirección o el puerto con «Editar la dirección objetivo» en ese mismo mensaje.

**Por qué pasa:** el túnel en sí está bien, pero el programa al que el tráfico debe llegar al final no responde. Por orden de probabilidad:

1. El programa está apagado en el servidor de destino. En paneles como 3x-ui, la página del panel puede abrirse y el inbound estar activado aunque el núcleo Xray se haya detenido. Mira el estado de Xray en la primera página de ese panel.
1. El programa escucha en otra dirección u otro puerto. Por ejemplo, está en `127.0.0.1:8080`, pero en el servicio escribiste `8081`.
1. La dirección objetivo es de otro servidor y el servidor de destino no tiene camino hasta ella.

**Qué hacer:** en el servidor de destino, prueba tú mismo el programa. Cambia `127.0.0.1` y `8080` por la «Dirección objetivo» y el «Puerto objetivo» del servicio:

```sh
curl --max-time 5 http://127.0.0.1:8080/
```

Si llega una respuesta, aunque sea una página de error, el programa está encendido. Si llega `Connection refused`, el programa no está en este puerto. Con este comando mira en qué puertos escucha el programa:

```sh
sudo ss -ltnp
```

Un programa que no es HTTP, por ejemplo un servidor VPN, no responde bien a `curl`. Para ese caso, en lugar de `curl` ejecuta `nc -vz -w 5 127.0.0.1 8080`.

**Cómo saber que quedó bien:** unos segundos después de encenderse el programa, la salud del túnel pasa a «Operativo».

## «Estado sin medir»

**Síntoma:** el túnel o el reenvío está «Activo», pero en lugar de «Operativo» o «Desconectado» dice «Estado sin medir».

No es un error, y el túnel puede estar funcionando perfectamente. Simplemente el panel no tiene forma de estar seguro. En vez de adivinar, te lo dice.

**Dónde ocurre:** solo en dos casos, ambos cuando el protocolo es solo UDP:

- Un túnel Kernel Forward cuya dirección objetivo no está en el propio servidor de destino, sino en un tercer servidor.
- Un [reenvío de puertos](../../port-forward/).

**Por qué no se puede medir:**

1. **Al otro lado no hay nadie que nos responda.** Una comprobación es como preguntar «¿estás ahí?» y oír «sí». En los demás túneles, nuestro nodo en el servidor de destino da esa respuesta. En estos dos casos, los paquetes van directos a una dirección donde no hay ningún nodo de TunnelSaz.
1. **UDP no confirma la entrega.** En TCP, los dos lados se saludan antes de enviar datos, como en una llamada que alguien tiene que contestar. Por eso, incluso sin nodo, se sabe que la aplicación está encendida. UDP es como echar una carta al buzón: quien la envía no sabe si llegó.
1. **Las aplicaciones UDP no responden a desconocidos.** WireGuard, por ejemplo, deja sin respuesta a propósito un mensaje sin la clave correcta. Así que, cuando no llega respuesta, desde fuera se ven igual tres casos: la aplicación está apagada, está encendida pero en silencio, o la red descartó el paquete.

Este límite es del propio UDP, y ninguna otra herramienta puede obtener una respuesta segura desde fuera.

**Qué hacer:**

1. Conéctate con la aplicación del propio usuario. Es la prueba más fiable.
1. Mira la «Descarga» y la «Subida». Si suben las dos, las respuestas de la aplicación están volviendo. Si solo sube la subida, los paquetes salen pero no llega respuesta.
1. Si quieres que el túnel se mida, ejecuta la aplicación en el propio servidor de destino o elige otro motor. Con los demás motores, el camino hasta el servidor de destino siempre se comprueba.
1. Si la aplicación también usa TCP, pon el protocolo «TCP + UDP» para que se compruebe por TCP.

## El túnel está operativo pero el usuario no se conecta

**Síntoma:** el túnel está «Activo» y «Operativo», pero el usuario no se conecta al servicio desde su teléfono o su computadora.

**Por qué pasa:** la medición de salud se hace desde dentro de los propios servidores. El usuario se conecta desde fuera al puerto del servicio en el servidor de origen, y la medición de salud no ve ese camino. Por orden de probabilidad:

1. El firewall del servidor de origen, o el firewall de su empresa de alojamiento, cerró el puerto del servicio.
1. El usuario se conecta a una dirección o un puerto equivocado, por ejemplo al servidor de destino en lugar del servidor de origen.
1. El servicio solo tiene TCP o solo UDP, pero el programa del usuario usa el otro.
1. El programa de destino acepta la conexión pero rechaza al usuario, por ejemplo porque la dirección o la clave en la configuración del usuario no coinciden con el servidor.

**Qué hacer:**

1. En el servidor de origen, mira el firewall:

   ```sh
   sudo ufw status
   ```

   Si es `Status: active` y el puerto del servicio no está en la lista, ábrelo. Cambia `443` por el puerto del servicio:

   ```sh
   sudo ufw allow 443/tcp
   ```

   Para un servicio UDP, ejecuta lo mismo con `udp`. Si la empresa de alojamiento también tiene firewall, abre el puerto allí también.

1. Desde una computadora fuera de estos dos servidores, por ejemplo tu propia computadora, comprueba el puerto del servicio. Cambia `IP_IR` por la dirección del servidor de origen:

   ```sh
   nc -vz -w 5 IP_IR 443
   ```

   En Windows, ejecuta lo mismo en PowerShell con `Test-NetConnection IP_IR -Port 443` y busca `TcpTestSucceeded : True`.

1. Mira la configuración del usuario: su dirección debe ser el servidor de origen y su puerto debe ser el puerto del servicio.

**Cómo saber que quedó bien:** el comando del paso 2 da `succeeded` desde fuera y el «Tráfico de las últimas 24 horas» en la tarjeta del túnel sube.

## Lentitud, cortes y reconexiones

**Síntoma:** los usuarios se conectan pero la velocidad es baja, las páginas tardan en abrir o la conexión se cae cada pocos minutos. Puede que la salud del túnel a veces pase a «Desconectado» y luego vuelva a «Operativo».

**Por qué pasa:**

1. La ruta entre los dos países está congestionada en esa misma hora o pierde paquetes. Esta es la causa más común y suele pasar más en las horas punta de la tarde.
1. El filtro hace más lento este tipo de túnel o corta su conexión cada cierto tiempo.
1. Uno de los dos servidores tiene poco ancho de banda o un procesador débil.
1. Si el servicio tiene ruta de respaldo y el túnel principal se desconecta a veces, cada cambio corta una vez las conexiones abiertas.

**Qué hacer:**

1. En el menú de la tarjeta del túnel, pulsa «Prueba de velocidad» y lee el resultado en [Medir velocidad y estabilidad](../../performance/).
1. Haz la misma prueba unas horas después. Si solo es lento en las horas punta, el problema es la ruta, no el túnel.
1. Con el [Buscador de túneles](../../tunnel-finder/) prueba otros tipos de túnel entre estos mismos dos servidores. Añade al servicio el túnel que sea más estable en esta ruta.
1. Si los cortes y reconexiones son por cambios seguidos, mira la sección [El servicio cambia una y otra vez](../failover/#el-servicio-cambia-continuamente-de-túnel).

**Cómo saber que quedó bien:** la prueba de velocidad da números parecidos en varias horas distintas y en el «Historial de cambios de túnel» no aparece un cambio nuevo.

## El túnel está «En pausa» y tiene «Fuera de los límites del plan»

**Síntoma:** el estado del túnel es «En pausa» y en su tarjeta aparece «Fuera de los límites del plan».

**Por qué pasa:** este túnel usa una opción o un límite que la licencia actual no tiene. Por ejemplo, el motor es de pago y el plan es gratuito, o el número de túneles supera el límite del plan. Si la licencia era de pago y su verificación en línea terminó, los túneles de pago también se pausan de la misma manera.

**Qué hacer:** mira la página «Licencia» en el panel y sigue [Solución de problemas de la licencia](../license/).

**Cómo saber que quedó bien:** después de activarse la licencia correcta, el túnel pasa solo a «Activo».

## Paso siguiente

Si el servicio tiene ruta de respaldo o balanceo de carga y el problema es el cambio entre túneles, mira [Solución de problemas de respaldo y balanceo de carga](../failover/).
