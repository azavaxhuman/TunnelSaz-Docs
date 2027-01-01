---
title: Mis configs y prueba del túnel
description: Guarda tus propios enlaces v2ray en el panel y pruébalos directamente o desde dentro de un túnel.
---

Si tus usuarios se conectan con aplicaciones como v2rayNG o Hiddify, cada uno tiene una «configuración»: un enlace que empieza por `vless://` o `vmess://` y similares, y que dice a dónde y cómo debe conectarse la aplicación. La página «Mis configs» guarda estos enlaces en el panel para que veas si de verdad funcionan, y además por el mismo camino que recorre el usuario. Después de leer esta página puedes añadir y probar una configuración y, según el resultado, saber si el problema está en el túnel o en la propia configuración.

## Añadir una configuración

1. En el menú «Mis configs», pulsa el botón «Añadir configuración».
1. Pega los enlaces en «Enlaces», un enlace por línea. Se aceptan enlaces `vless`, `vmess`, `trojan` y `ss`, hasta 200 enlaces cada vez. También se acepta una configuración sin TLS ni Reality; si es `vless` o `trojan`, recibe la etiqueta «Sin cifrar». Si un enlace no se acepta, el panel indica qué parte tiene el problema.
1. El «Nombre» es opcional. Si se deja vacío, se usa el nombre que está dentro del enlace o la dirección del servidor.
1. Pulsa «Añadir configuraciones». Los enlaces repetidos se descartan.

El enlace completo se guarda solo en el panel y ya no se vuelve a mostrar. Por eso el panel no sirve para guardar los enlaces y copiarlos otra vez; conserva también los enlaces originales en otro lugar. El panel completo guarda hasta 500 configuraciones.

## Añadir una suscripción

Una suscripción (subscription) es un enlace que tiene detrás una lista de configuraciones, como el enlace que paneles como 3x-ui o Marzban dan a cada usuario.

1. Pulsa «Añadir suscripción» y pega el «Enlace de suscripción».
1. El panel abre el enlace y añade las configuraciones que contiene. Cada suscripción trae hasta 200 configuraciones y el panel guarda hasta 20 suscripciones.
1. Las configuraciones de cada suscripción se listan con el nombre de esa misma suscripción.

Actualiza la suscripción cuando quieras con «Actualizar». En «Editar» también puedes poner «Actualizaciones automáticas» cada 10 minutos, cada 1 hora, cada 6 horas, cada 24 horas o en un número personalizado entre 10 minutos y una semana, o «Desactivado». Si la actualización falla, el panel lo vuelve a intentar una hora después.

## Probar una configuración directamente

En el menú de cada configuración, pulsa «Probar configuración».

1. **«Servidor de prueba»:** la prueba se hace desde este mismo servidor. Normalmente, el servidor de origen o el servidor del panel.
1. **«Dirección de descarga»:** el archivo que se descarga para medir la velocidad. Elige una de las opciones preparadas o escribe una «Dirección personalizada».
1. **«Segundos»:** la duración de la descarga. Por defecto son 4 segundos. Otra duración, de 1 a 15 segundos, está incluida en los planes Pro y Plus.
1. Pulsa «Iniciar prueba». La prueba dura hasta un minuto.

El servidor elegido ejecuta el programa Xray con esta configuración y pasa por cuatro etapas seguidas: «Iniciar Xray», «Conectar», «Latencia» y «Descarga». El resultado es o «En funcionamiento», con el tiempo de conexión, la latencia, el jitter (variación de la latencia) y la velocidad de descarga, o «se quedó en la etapa ...». El «Registro de Xray» debajo del resultado muestra el error exacto.

| Dónde se quedó | Significa |
| --- | --- |
| Iniciar Xray | Xray no se ejecutó con esta configuración: el enlace está incompleto o Xray no reconoce algún ajuste de él. El «Registro de Xray» dice el motivo exacto |
| Conectar | La primera solicitud a la «Dirección de descarga» a través de la configuración no obtuvo respuesta. O el servidor de la configuración no está accesible, o la dirección, el puerto o ajustes como `uuid` y la contraseña no coinciden con ese servidor |
| Latencia | La primera solicitud obtuvo respuesta, pero las siguientes no. La conexión es inestable |
| Descarga | Funciona, pero el archivo no se descargó. Prueba con otra «Dirección de descarga» |

:::note[Límite de velocidad en el plan gratuito]
En el plan gratuito la velocidad de descarga se mide como máximo hasta 10 megabits por segundo y el resultado dice justamente eso: «La velocidad de descarga en este plan se mide como máximo hasta ...». Es decir, puede que la configuración sea más rápida y este número sea el límite de la medición, no la velocidad real.
:::

## Probar desde dentro del túnel

Esta es la misma «Prueba de velocidad» del menú de cada túnel ([Gestión de servicios y túneles](../services/#menú-de-cada-túnel)) y está incluida en los planes Pro y Plus. Esta vez la configuración se conecta desde el servidor de origen y desde dentro de ese mismo túnel al servidor de destino, es decir, por el mismo camino que recorre el usuario.

Ejemplo: tus usuarios se conectan a `IP_IR:18080` y Xray en el servidor exterior escucha en el puerto `8080`. Añade una configuración con la dirección `IP_KHAREJ` y el puerto `8080` y ejecuta «Prueba de velocidad» desde el menú del túnel. El panel lleva por su cuenta la configuración al puerto `18080` del servidor de Irán y la prueba desde dentro del túnel.

- **«Puerto del servicio»:** en «Automático», el panel elige un puerto del servicio cuyo puerto de destino sea el mismo que el puerto de la configuración. Si ninguno coincide, elige el puerto tú mismo.
- Solo el servicio TCP mueve la configuración v2ray. En el servicio UDP esta opción no existe.
- Solo se prueba el túnel que ahora mismo lleva tráfico. Si ves el mensaje «Este túnel no lleva tráfico ahora mismo. Cambia a él primero.», cambia primero a ese túnel. En el [Balanceo de carga](../load-balancing/) se prueba cada túnel que está «En el balanceo de carga».
- El puerto que está detrás de la pasarela SOCKS5 de momento no se prueba con una configuración.

Si la configuración «En funcionamiento» en la prueba directa pero no desde dentro del túnel, el problema está en el túnel y debes ver [Solución de problemas del túnel](../troubleshooting/tunnels/). Si ambas fallan, el problema está en la propia configuración o en el servidor de destino.

### Configuración de prueba de cada servicio

En los planes Pro y Plus, en cada servicio puedes elegir una «Configuración de prueba» para que la ventana «Probar túnel» ya la tenga seleccionada. El servicio también muestra el último resultado: «Última prueba con ...».

## Otras tareas con las configuraciones

- **Buscador de túneles:** en el plan Pro, el [Buscador de túneles](../tunnel-finder/) puede, en lugar de tráfico de prueba, probar tu propia configuración desde dentro de cada túnel TCP («Probar con mi configuración»).
- **Reenvío de puertos:** en los planes Pro y Plus, el menú de cada [Reenvío de puertos](../port-forward/) tiene «Probar con una configuración». Elige una configuración cuyo servidor sea la misma dirección de destino del reenvío. El servidor se conecta desde este mismo reenvío al servidor de la configuración y mide la velocidad. El reenvío no se prueba solo con UDP.
- **Proxy de conexión del panel:** si el panel no puede conectarse directamente a un servidor, puede conectarse a través de una de tus configuraciones ([Editar servidor](../servers/#editar-servidor)).
- **Editar:** desde el menú de cada configuración. Puedes cambiar el nombre, la dirección del servidor, el puerto y el SNI, o pegar un enlace nuevo que sustituya todos los datos. El enlace actual no se muestra por seguridad. De una configuración que viene de una suscripción solo se puede cambiar el nombre.
- **Eliminar:** desde el menú de cada configuración. Eliminar una configuración no toca los túneles ni los servicios. Eliminar una suscripción borra también las configuraciones que vinieron de ella.

## Siguiente paso

Para comparar dos túneles con números, mira [Medir la velocidad y la estabilidad](../performance/).
