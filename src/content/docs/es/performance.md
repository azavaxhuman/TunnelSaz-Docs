---
title: Medir velocidad y estabilidad
description: Para elegir un túnel, mide por separado la latencia, la velocidad de transferencia y las caídas.
---

Esta página explica qué muestra cada número de medición y cómo comparar dos túneles de forma justa. Después de leerla podrás elegir, entre dos túneles de un servicio, el que te sirva.

Puede que un túnel lleve archivos grandes rápido, pero que la respuesta a las solicitudes cortas llegue tarde. En servicios donde el usuario espera una respuesta, importa más el tiempo hasta la primera respuesta. En la transferencia de archivos, importa más el volumen de datos que llega cada segundo.

## ¿Qué muestra cada número?

| Número | ¿Qué mide? | ¿Dónde se usa? |
| --- | --- | --- |
| Tiempo de ida y vuelta (RTT) | Tiempo desde el envío de una solicitud de prueba hasta la llegada de la respuesta | Solicitudes cortas y seguidas |
| Velocidad de transferencia | Volumen de datos recibido dividido entre el tiempo de transferencia | Descarga, subida y transferencia larga |
| Variación de la latencia | Cambio del tiempo de respuesta entre muestras | Voz, vídeo y servicios donde el usuario espera respuesta |
| Error y caídas | Proporción de pruebas fallidas y duración de las caídas | Encontrar un túnel que a veces deja de funcionar |

Supón que el túnel A tiene una velocidad de **42 megabits por segundo** y una latencia de **62 milisegundos**, y el túnel B, **76 megabits por segundo** y **94 milisegundos**. El túnel B lleva más datos cada segundo y el túnel A responde antes. La elección depende del trabajo que hacen los usuarios con el servicio.

:::tip[¿Cómo leo megabits y milisegundos?]
Cada 8 megabits son un megabyte. Así, un túnel con una velocidad de 76 megabits por segundo lleva un archivo de 100 megabytes en unos 11 segundos. Un milisegundo es la milésima parte de un segundo: una latencia de 62 milisegundos significa que cada mensaje y su respuesta tardan en conjunto un poco más de una vigésima de segundo. Para juegos y llamadas de voz, una latencia inferior a 100 milisegundos es buena.
:::

## Herramientas de medición en el panel

El panel tiene tres herramientas y cada una mide una cosa:

| Herramienta | Qué mide | Dónde está |
| --- | --- | --- |
| Prueba de rendimiento | Capacidad del propio servidor y ruta directa entre dos servidores sin túnel | Menú «Prueba de rendimiento» |
| Prueba de velocidad del túnel | Una configuración v2ray desde dentro del mismo túnel, por el mismo camino que recorre el usuario (Pro y Plus) | Menú de cada túnel, [Mis configs y prueba del túnel](../configs/#probar-desde-dentro-del-túnel) |
| Buscador de túneles | Varios motores y métodos de transporte entre dos servidores para que encuentres el mejor | Menú «Buscador de túneles», [Buscador de túneles](../tunnel-finder/) |

El orden correcto suele ser este: primero, con la prueba de rendimiento, mira cuánta capacidad tiene la propia ruta; después, con el buscador de túneles, encuentra el túnel adecuado; y por último, con la prueba de velocidad del túnel, mira qué recibe realmente el usuario.

### Prueba de rendimiento del servidor

«Rendimiento del servidor» se ejecuta en el propio servidor y sin red. Elige el servidor y pulsa «Ejecutar prueba del servidor». La prueba tarda unos 15 segundos. Durante este tiempo el procesador del servidor se satura y se escriben 64 megabytes en el disco, que luego se borran, así que no la ejecutes en las horas de más carga.

- **«SHA-256 en un núcleo» y «en todos los núcleos»:** velocidad del procesador. Si el número de todos los núcleos no es mucho mayor que el de un núcleo, los núcleos están repartidos entre varios servidores virtuales.
- **«Cifrado AES-GCM»:** la mayoría de los túneles cifran el tráfico con este método. Si este número es menor que la velocidad de internet del servidor, el procesador es el límite de velocidad del túnel. Si junto a «AES por hardware» dice «No, el cifrado es más lento», el cifrado en este servidor es más lento.
- **«Copia en memoria», «Escritura en disco» y «Tiempo por fsync»:** lentitud de la memoria y del disco. Importa para los registros y la base de datos del panel.

### Prueba de rendimiento de la ruta

«Calidad de la ruta entre dos servidores» se conecta directamente, sin túnel, desde el servidor de origen al servidor de destino. El resultado es el límite de cualquier túnel que crees entre estos dos servidores, porque el túnel no añade velocidad a la ruta.

1. Elige «Servidor de origen» y «Servidor de destino». Deben ser dos servidores distintos.
1. Elige el «Protocolo». TCP mide la latencia y la velocidad. UDP también muestra la pérdida de paquetes, que importa para los túneles UDP y KCP.
1. Elige la «Duración de cada prueba». Una prueba más larga es más precisa, pero consume más tráfico.
1. Pulsa «Ejecutar prueba de ruta».

El servidor de destino abre un puerto entre `29000` y `29999` durante la prueba. Si hay un cortafuegos activo en el servidor de destino, este rango debe estar abierto para el servidor de origen. Si el resultado dice «Parte de la prueba de ruta no se ejecutó» y se quedó en la etapa «Conectar», revisa esto primero.

La pérdida de paquetes UDP de más del 1 % afecta a los túneles UDP. Si la «Descarga UDP» es mucho menor que la «Descarga TCP», la ruta limita UDP y los túneles TCP son mejores para estos dos servidores.

### Comparación antes y después del cambio

El resultado de cada ejecución aparece junto a la ejecución anterior del mismo servidor o de la misma ruta. Con «Comparado con», elige una de las 10 ejecuciones anteriores. Un número verde significa que ha mejorado y uno rojo, que ha empeorado. Por eso, antes de cualquier cambio, por ejemplo antes de la [optimización del servidor](../optimize/), ejecuta una vez y después otra.

Los resultados solo se guardan en este navegador, no en el panel. No se ven en otro navegador ni después de borrar los datos del sitio. Con «Compartir como imagen» puedes sacar una foto del resultado.

## Mide dos túneles en las mismas condiciones

1. Para ambos túneles usa los mismos dos servidores, la misma dirección objetivo, la misma duración de prueba y la misma dirección de transferencia. Anota por separado el resultado de descarga y de subida.
1. Mide por separado para cada túnel la conexión, la respuesta de la aplicación y la velocidad de transferencia.
1. Repite la prueba varias veces, también en las horas de más carga. Junto a la mediana y el percentil 95 de la latencia, anota el número de pruebas fallidas. La mediana es el número que ha quedado por encima de la mitad de las pruebas. El percentil 95 significa que 95 pruebas de cada 100 han sido más rápidas que él, así que muestra cuánto se vuelve lento en los peores momentos habituales.
1. Antes de elegir, envía una solicitud desde la red del usuario al puerto de entrada del servidor de origen y mira la respuesta de la aplicación. La prueba entre dos servidores solo mide la distancia entre esos dos servidores.

## ¿Qué afecta a la velocidad?

La ruta de red, el ancho de banda (la mayor velocidad que permite el internet del servidor), la carga del procesador, la congestión de la red y la sobrecarga del protocolo (los datos extra que cada método de transporte envía junto a los datos originales para empaquetarlos) afectan al resultado. En los mismos dos servidores, cambiar el motor puede reducir la latencia y a la vez bajar la velocidad de transferencia. Compara en el mismo servicio los motores que encajan con tu servicio.

## Siguiente paso

Si tu servicio tiene varios túneles, puedes hacer que uno sea de respaldo de otro o repartir la carga entre ellos: [Ruta de respaldo automática](../failover/) y [Balanceo de carga entre túneles](../load-balancing/).
