---
title: Respaldo y balanceo de carga
description: Un servicio que cambia continuamente entre túneles, un cambio que «se revirtió» o no se realizó, y un túnel que ha quedado fuera del balanceo de carga.
sidebar:
  order: 3
---

Esta página es para servicios que tienen [Ruta de respaldo automática](../../failover/) o [Balanceo de carga entre túneles](../../load-balancing/). Recuerda que las dos cosas las hace el nodo del servidor de origen, no el panel, y que las dos dependen de la salud de cada túnel. Si un túnel está «Desconectado», mira primero [Solución de problemas de túneles](../tunnels/#el-túnel-está-desconectado).

Cada cambio se registra en el «Historial de cambios de túnel» de ese mismo servicio: de qué túnel a qué túnel, por qué, y su resultado. La mayoría de las secciones de esta página empiezan por ese historial.

## El servicio cambia continuamente de túnel

**Síntoma:** en el «Historial de cambios de túnel» aparecen seguidos «Cambio automático por caída del túnel» y «Cambio automático: regreso al túnel preferido», y los usuarios se cortan un instante cada vez. Si el aviso de Telegram está activado, llegan mensajes seguidos.

**Por qué ocurre:**

1. **El túnel principal no es estable.** Funciona unos minutos, se corta unos segundos y vuelve a funcionar. Cada corte lleva el servicio al respaldo y devuelve su salud durante 5 minutos.
1. **Los valores de «Comprobación de estado» son demasiado sensibles para esta ruta.** Por ejemplo, «Intervalo de comprobación» de 3 segundos y «Fallos para marcarlo como caído» de 1. Con estos valores basta un retraso corto para que el túnel cuente como «Desconectado».
1. **La «Espera antes de volver al túnel principal» es corta.** El servicio vuelve pronto al túnel principal y, como el túnel principal aún no es estable, se corta de nuevo.

El nodo separa al menos un minuto dos cambios automáticos de un servicio. Así que un cambio continuo significa cada uno o dos minutos, no cada pocos segundos.

**Qué hacer:** una o varias de estas cosas, de la más sencilla a la más difícil:

1. En «Modo del servicio», sube «Fallos para marcarlo como caído», por ejemplo a 5. Con un «Intervalo de comprobación» de 5, el túnel solo queda «Desconectado» cuando no responde durante 25 segundos seguidos.
1. Aumenta la «Espera antes de volver al túnel principal», por ejemplo a 1800 segundos, es decir, media hora. O activa «No volver al túnel principal después de pasar a uno de respaldo» para que el servicio se quede en el respaldo y lo devuelvas tú cuando quieras.
1. Cambia el orden de los túneles y pon primero el túnel que es más estable en esta ruta. Con el [Buscador de túneles](../../tunnel-finder/) puedes comparar varios tipos de túnel entre estos mismos dos servidores.
1. Si los dos túneles están bien y solo quieres que los usuarios no se corten, prueba el [Balanceo de carga](../../load-balancing/). En el balanceo de carga, el túnel averiado se aparta a un lado sin que los túneles se reinicien, así que las conexiones de los túneles sanos no se tocan.

**Cómo saber que se ha arreglado:** unas horas después, el «Historial de cambios de túnel» muestra solo unos pocos cambios y con motivo.

## El cambio «Revertido»

**Síntoma:** en el «Historial de cambios de túnel» el resultado de un cambio es «Revertido». En Telegram también puede haber llegado un mensaje como este: «El cambio automático del servicio «web» del túnel 1 (rathole/tcp) al túnel 2 (gost/tls) no se realizó y se revirtió.»

**Por qué ocurre:** el nodo ha pasado el servicio al túnel nuevo, pero el túnel nuevo no ha arrancado en el servidor. Así que el nodo vuelve al túnel anterior para que el servicio no se quede sin túnel. Las causas, por orden de probabilidad:

1. Otro programa ha ocupado un puerto que necesita el túnel nuevo.
1. El túnel nuevo tiene un «Error» en uno de los dos servidores.

**Qué hacer:**

1. Mira la tarjeta del túnel nuevo. El estado y el texto del error indican la causa.
1. Arréglalo con [Solución de problemas de túneles](../tunnels/), por ejemplo en la sección [«Puerto ocupado»](../tunnels/#puerto-ocupado).
1. No hace falta repetir el cambio a mano. El nodo lo vuelve a intentar por sí mismo al menos 5 minutos después. Si no quieres esperar, pulsa «Cambiar a este túnel» en ese mismo túnel.

Si el servicio tiene una «Configuración de prueba», el cambio se hace con una regla en el núcleo de Linux y el túnel no se reinicia. Así que en esos servicios no ocurre «Revertido».

**Cómo saber que se ha arreglado:** el siguiente cambio del historial tiene «Listo».

## El cambio manual no se realizó

**Síntoma:** has pulsado «Cambiar a este túnel» y ha pasado una de estas cosas:

- El botón no funciona y junto a él dice: «El servidor de origen no está conectado y el cambio se hace en este mismo servidor.»
- O bien: «… todavía no está instalado en …».
- O el cambio ha quedado registrado en el historial como «Falló» o «Revertido».

**Por qué ocurre:**

1. El cambio lo hace el nodo del servidor de origen. Si el panel no llega a ese servidor, el cambio manual no es posible. Aunque los túneles funcionen.
1. El motor del túnel nuevo aún no está instalado en uno de los dos servidores. Normalmente porque el nodo de ese servidor es antiguo o todavía no ha descargado el motor.
1. «Falló» significa que el panel no pudo hacer llegar la orden al nodo. «Revertido» significa que el nodo recibió la orden, pero el túnel nuevo no arrancó.

**Qué hacer:**

1. Si el servidor de origen no aparece como «Conectados» en «Servidores», mira primero [Servidor y nodo](../servers/).
1. Si el motor no está instalado, espera unos minutos o actualiza el nodo de ese mismo servidor. Mira [Actualización de nodos](../../maintenance/#actualizar-los-nodos).
1. Para «Revertido», mira la sección [El cambio «Revertido»](#el-cambio-revertido).

En la ruta de respaldo automática no hay botón «Cambiar a este túnel». Ahí cambia el túnel preferido moviendo el «Orden de los túneles» en «Modo del servicio».

**Cómo saber que se ha arreglado:** la etiqueta «Ruta actual» aparece en el túnel nuevo y el historial muestra «Listo».

## El túnel se cortó, pero el servicio no pasó al respaldo

**Síntoma:** el túnel preferido está «Desconectado», pero el servicio sigue en ese mismo túnel y en el «Historial de cambios de túnel» no aparece nada nuevo.

**Por qué ocurre:**

1. **El túnel de respaldo tampoco está sano.** El nodo solo cambia a un túnel que esté «Operativo». Si el respaldo también está «Desconectado» o todavía está «Comprobando», el servicio no tiene a dónde ir.
1. **Todavía no es el momento.** Con los valores predeterminados, la caída del túnel se ve unos 15 segundos después. Si el cambio anterior fue hace menos de un minuto, el nodo espera hasta que termine ese minuto. Si el cambio anterior fue «Revertido», el nodo espera 5 minutos.
1. **La licencia no incluye la ruta de respaldo.** El panel dice esto: «La ruta de respaldo automática está activada, pero la licencia actual no la incluye. El servidor de origen, como en el modo manual, solo mantiene el túnel preferido.»
1. **El modo del servicio es «Manual».** En el modo manual la salud se mide y se muestra, pero el túnel no cambia de forma automática.

**Qué hacer:** mira el estado del túnel de respaldo y, si no está sano, arréglalo con [Solución de problemas de túneles](../tunnels/). Si ha aparecido un mensaje de licencia, mira [Solución de problemas de licencia](../license/). Junto al nombre del servicio mira también que diga «Modo: Ruta de respaldo automática».

**Cómo saber que se ha arreglado:** cuando el túnel de respaldo está «Operativo» y el túnel preferido sigue «Desconectado», como mucho un minuto después aparece el cambio en el historial.

## Un túnel ha quedado fuera del balanceo de carga

**Síntoma:** en la tarjeta de un túnel aparece «Fuera del balanceo de carga» y el panel dice esto: «El túnel … no está sano y ha quedado fuera del balanceo de carga. Cuando esté sano, volverá por sí mismo.» En Telegram también puede haber llegado un mensaje como este: «El túnel 2 (gost/tls) ha salido del balanceo de carga del servicio «web» (no estaba sano).»

**Por qué ocurre:** el nodo ha visto este túnel como «Desconectado» o «No se puede acceder a la dirección objetivo» y no le da conexiones nuevas. Esto es el comportamiento correcto del balanceo de carga, no una avería suya. El túnel en sí está averiado. (En «Menor latencia», un túnel sano que no es el más rápido se muestra como «En espera», no como «Fuera del balanceo de carga», y no tiene ningún problema.)

**Qué hacer:** arregla ese mismo túnel con [Solución de problemas de túneles](../tunnels/). No hace falta cambiar nada en «Modo del servicio».

**Cómo saber que se ha arreglado:** después de 2 respuestas correctas seguidas, la etiqueta del túnel pasa a «En el balanceo de carga» y, si el aviso de Telegram está activado, llega un mensaje como «El túnel 2 (gost/tls) ha vuelto al balanceo de carga del servicio «web».»

## «No hay túneles operativos»

**Síntoma:** en los detalles de un servicio que tiene balanceo de carga aparece esto: «No hay túneles operativos, así que el tráfico del servicio no puede pasar.»

**Por qué ocurre:** todos los túneles del servicio están «Desconectado» o «No se puede acceder a la dirección objetivo». Si todos tienen «No se puede acceder a la dirección objetivo», el problema no son los túneles. El programa del servidor de destino no responde. En este caso el nodo mantiene la misma lista anterior de túneles para que el servicio no se quede sin túnel.

**Qué hacer:** si todos tienen «No se puede acceder a la dirección objetivo», mira la sección [«No se puede acceder a la dirección objetivo»](../tunnels/#no-se-puede-acceder-a-la-dirección-objetivo). Si no, mira primero que el servidor de origen y el servidor de destino estén «Conectados», y después evalúa cada túnel por separado con [Solución de problemas de túneles](../tunnels/#el-túnel-está-desconectado).

**Cómo saber que se ha arreglado:** el mensaje desaparece de los detalles del servicio y al menos un túnel pasa a «En el balanceo de carga».

## Los usuarios se desconectan cuando vuelve un túnel

**Síntoma:** el servicio tiene «Fijo por IP». Después de que un túnel salga del balanceo de carga o vuelva, algunos usuarios tienen que iniciar sesión de nuevo en el programa; por ejemplo, en un sitio web se les cierra la sesión.

**Por qué ocurre:** en «Fijo por IP», el nodo calcula a partir de la IP del usuario y del número de túneles sanos a qué túnel va cada usuario. Cuando ese número cambia, la mayoría de las IP reciben otro túnel. Los programas que vinculan el inicio de sesión del usuario a su IP o al servidor que está detrás del túnel ven este cambio como un inicio de sesión nuevo.

**Qué hacer:** este comportamiento es normal en este método. Primero arregla el túnel inestable para que el número de túneles sanos cambie menos. Si el balanceo de carga solo lo querías para un caso de emergencia, pon la «Ruta de respaldo automática»: todos los usuarios se quedan en un solo túnel y solo se mueven cuando ese túnel falla. Mira [¿Qué método elijo?](../../load-balancing/#qué-método-elijo).

**Cómo saber que se ha arreglado:** el «Historial de cambios de túnel» muestra menos idas y vueltas de los túneles.

## Siguiente paso

Si el problema está en un túnel en sí, mira [Solución de problemas de túneles](../tunnels/).
