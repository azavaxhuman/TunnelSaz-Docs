---
title: Licencia
description: Licencias que no se activan, verificaciones en línea que no se renuevan, túneles de pago que se han detenido y mensajes de la página «Licencia».
sidebar:
  order: 6
---

Los mensajes de esta página aparecen en la página «Licencia» del panel. Si no sabes qué es la verificación en línea, lee primero [Licencia y verificación en línea](../../license/).

## La licencia está «Inactiva»

**Síntoma:** Ningún túnel se ejecuta y la página «Licencia» dice que la licencia está «Inactiva».

**Por qué ocurre:** Cada panel, incluso con el plan «Free», necesita una licencia. Hasta que la licencia no esté activa, los servidores no ejecutan ningún túnel.

**Qué hacer:** [Obtén la licencia gratuita](../../license/#obtener-una-licencia-gratuita). Envía el código de activación al bot desde esa misma página «Licencia».

**Cómo saber que está bien:** La página «Licencia» muestra el plan y los túneles pasan a «Activo» unos segundos después.

## «Este panel aún no está activado en el bot.»

**Síntoma:** Después de pulsar «Obtener la licencia automáticamente» aparece este mensaje.

**Por qué ocurre:** El código de activación de este panel aún no está registrado en el bot.

**Qué hacer:** Envía el código de activación al bot [@Tunnelsazbot](https://t.me/Tunnelsazbot) y después pulsa otra vez «Obtener la licencia automáticamente».

**Cómo saber que está bien:** El mensaje desaparece y el plan se ve en la página «Licencia».

## «No se pudo obtener la licencia automáticamente.»

**Síntoma:** Después de pulsar «Obtener la licencia automáticamente» aparece este mensaje.

**Por qué ocurre:** Ni el panel ni ninguno de sus servidores llegó al servicio de licencias. Normalmente la conexión de internet del servidor del panel está restringida hacia fuera.

**Qué hacer:** Comprueba la conexión de internet del servidor del panel, o asegúrate de que al menos uno de sus servidores está «Conectados» y tiene salida a internet libre. Los detalles del error están en el registro del panel:

```sh
sudo tunnelsaz-panel logs
```

**Cómo saber que está bien:** «Obtener la licencia automáticamente» termina sin error.

## «El panel lleva un tiempo sin conectar con el servicio de licencias.»

**Síntoma:** La página «Licencia» dice: «El panel lleva un tiempo sin conectar con el servicio de licencias. Si no se conecta antes de …, los túneles de pago … se detendrán.»

**Por qué ocurre:** La verificación en línea se renueva cada pocas horas y esta vez no se ha renovado, porque el panel y sus servidores no han llegado al servicio de licencias. Todavía no se ha detenido nada.

**Qué hacer:** Arregla la conexión del panel o de uno de sus servidores a internet antes del plazo que indica el mensaje. Si no hay forma, envía la [solicitud manual](../../license/#cuando-no-hay-ningún-camino-al-servicio-de-licencias).

**Cómo saber que está bien:** El mensaje desaparece y «Verificación en línea hasta» muestra una fecha nueva.

## «Los túneles de pago están en pausa hasta que se restablezca la conexión.»

**Síntoma:** La página «Licencia» dice esto y los túneles que tienen una opción de pago están «En pausa».

**Por qué ocurre:** La verificación en línea ha caducado y no se ha renovado. No se ha borrado nada. Hasta que llegue una verificación nueva, no se puede crear ni cambiar un túnel u opción de pago.

**Qué hacer:** Igual que en la sección anterior, arregla la conexión del panel o de uno de sus servidores al servicio de licencias, o envía la [solicitud manual](../../license/#cuando-no-hay-ningún-camino-al-servicio-de-licencias).

**Cómo saber que está bien:** El mensaje desaparece y los túneles de pago vuelven a estar «Activo» por sí solos.

## Después de reiniciar, los túneles de pago de un servidor no arrancan

**Síntoma:** Después de reiniciar un servidor, sus túneles gratuitos están encendidos pero los de pago están apagados.

**Por qué ocurre:** Después del reinicio, el nodo de ese servidor espera una verificación en línea nueva y esa verificación solo la obtiene a través del panel.

**Qué hacer:** Asegúrate de que el panel está encendido, de que ese servidor está «Conectados» en «Servidores» y de que el panel llega al servicio de licencias. Si el servidor está «Inaccesible», mira [Servidor y nodo](../servers/#el-servidor-está-inaccesible).

**Cómo saber que está bien:** Unos segundos después de que el servidor pase a «Conectados», sus túneles de pago pasan a «Activo».

## «Esta licencia está activa ahora mismo en otra versión del panel…»

**Síntoma:** La página «Licencia» muestra este mensaje.

**Por qué ocurre:** Este mismo panel está encendido también en otro sitio, por ejemplo tienes su copia de seguridad restaurada en otro servidor y el servidor anterior sigue encendido. Cada licencia funciona en un solo panel a la vez.

**Qué hacer:** Mira [Un panel a la vez](../../license/#un-panel-en-cada-momento) y elige en el bot el panel que quieres conservar. Apaga el otro panel.

**Cómo saber que está bien:** El mensaje desaparece del panel que has conservado.

## «La licencia de este panel se transfirió a otro panel desde el bot.»

**Síntoma:** La página «Licencia» muestra este mensaje.

**Por qué ocurre:** Tú o alguien con tu cuenta de Telegram ha transferido la licencia a otro panel desde el bot.

**Qué hacer:** Si lo has hecho tú, no hace falta hacer nada. Si no, pulsa «Soporte» en el bot y cuenta el problema.

**Cómo saber que está bien:** Soporte te aclara el estado.

## «Esta licencia pertenece a otra instalación del panel.»

**Síntoma:** Has introducido el texto de la licencia a mano y aparece este mensaje.

**Por qué ocurre:** El texto de la licencia no es de este panel. Normalmente porque has reinstalado el panel y el panel nuevo tiene otro código de activación.

**Qué hacer:** Transfiere la licencia al panel nuevo desde el bot: en «Mis paneles» abre el panel anterior y pulsa «Traspasar».

**Cómo saber que está bien:** «Obtener la licencia automáticamente» obtiene la licencia en el panel nuevo.

## «Aún no ha llegado la hora de inicio de la licencia…»

**Síntoma:** La página «Licencia» tiene este mensaje: «Aún no ha llegado la hora de inicio de la licencia. Pulsa otra vez la obtención automática y, si no se resuelve, escribe a soporte.» Al registrar la licencia también puede aparecer el mensaje «La licencia aún no es válida…».

**Por qué ocurre:** El panel compara la hora de inicio de la licencia con la hora que ha firmado el servicio de licencias, y las dos no coinciden.

**Qué hacer:** Pulsa otra vez «Obtener la licencia automáticamente». Si el mensaje sigue, escribe a soporte.

**Cómo saber que está bien:** El mensaje desaparece.

## «Esta respuesta no es de la solicitud que este panel creó desde el último arranque…»

**Síntoma:** Has introducido en el panel la respuesta de la solicitud manual y aparece este mensaje.

**Por qué ocurre:** El panel se reinició después de crear el texto de la solicitud, o la respuesta que has introducido es de una solicitud más antigua.

**Qué hacer:** Crea un texto de solicitud nuevo, envíalo otra vez al bot e introduce la respuesta nueva.

**Cómo saber que está bien:** El panel acepta la respuesta y «Verificación en línea hasta» muestra una fecha nueva.

## «El código de renovación no es válido para este panel.»

**Síntoma:** Has introducido el código de renovación y aparece este mensaje.

**Por qué ocurre:** El código se copió incompleto o se emitió para otro panel.

**Qué hacer:** Copia el código de nuevo y completo, y comprueba que se emitió para este mismo panel.

**Cómo saber que está bien:** El panel acepta el código.

## «El plan actual no incluye esta opción.» o «Has llegado al límite permitido del plan actual.»

**Síntoma:** Al crear o cambiar algo en el panel aparece uno de estos dos mensajes.

**Por qué ocurre:** Lo que quieres hacer es una opción de pago, o supera el límite del plan actual. Por ejemplo, el plan «Free» tiene un servicio.

**Qué hacer:** Mira [Planes](../../plans/) y, si hace falta, sube de plan.

**Cómo saber que está bien:** Después de mejorar el plan, esa misma acción se hace sin ningún mensaje.

## Siguiente paso

Si el problema no se ha resuelto, empieza por [Obtener ayuda](../#pedir-ayuda).
