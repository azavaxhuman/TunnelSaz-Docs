---
title: Optimización del servidor
description: Consulta varios ajustes de red del kernel desde el panel, lee las sugerencias y aplícalas o revierte todo con un botón.
---

La página «Optimización del servidor» revisa varios ajustes de red del servidor y dice cuáles son mejores para tus túneles. Estos ajustes pertenecen al kernel del servidor, es decir, al núcleo del sistema operativo Linux por el que pasa todo el tráfico de red. Después de leer esta página sabrás qué hace cada opción, exactamente qué cambia antes de aplicarla y cómo revertir todo si te arrepientes.

:::caution[Estos ajustes cambian todo el servidor]
Estos ajustes afectan a todos los programas del servidor, no solo a los túneles. Antes del primer cambio, el panel guarda en el propio servidor el valor anterior de cada ajuste y lo devuelve con un botón cuando quieras.
:::

## Pasos

1. En el menú «Optimización del servidor», elige el servidor. Solo se revisa un servidor que esté en línea. Hasta aquí no cambia nada en el servidor.
1. La sección «Comprobación del servidor y la ruta» muestra la versión del kernel, el tipo de virtualización y la interfaz de red principal.
1. Para una sugerencia más precisa, en «Servidor para medir la ruta» elige el otro servidor de los túneles y pulsa «Medir la ruta». Si este servidor es el servidor de origen, la prueba va de él al servidor elegido; y si es el servidor de destino, al revés. El resultado es algo así: «Ruta del servidor de Irán al servidor extranjero: latencia 90 ms, pérdida 2 %, velocidad ...».
1. Elige el rol del servidor: «Servidor de origen», «Servidor de destino» o «Ambos roles». El panel deduce el rol de los túneles de este servidor, y las sugerencias dependen de él.
1. Pulsa «Seleccionar sugerencias» o activa y desactiva cada opción con su interruptor.
1. La sección «Cambios previstos» muestra tres valores para cada ajuste: «Ahora», «Tras aplicar» y «Valor original». Léela.
1. Pulsa «Aplicar cambios» y confirma. El mensaje «Ajustes del servidor aplicados» significa que el trabajo terminó.

Los ajustes se guardan en el servidor y permanecen incluso después de reiniciar.

## ¿Qué rol elegir?

- **«Servidor de origen» o «Servidor de destino»:** si eliges uno de estos, conviene mantener el servidor solo en ese rol. No conviertas un servidor ajustado como origen en el destino de otro túnel, ni al revés.
- **«Ambos roles»:** para un servidor que es origen en un servicio y destino en otro. Los ajustes de los dos roles se activan juntos y no chocan. Aun así, el tráfico de ambos comparte una línea y un procesador, así que separa los roles si tienes otro servidor.

Que el túnel sea directo o inverso no cambia el rol. El servidor al que se conectan los usuarios es siempre el de origen. Si el servidor tiene ahora los dos roles y eliges solo uno, el panel avisa y un botón elige «Ambos roles».

## ¿Qué hace cada opción?

Junto a cada opción aparece una de estas etiquetas: «Sugerido», «Opcional», «Activado» o «Ya está en vigor» (el servidor ya tenía ese valor). Debajo de cada opción también aparece el motivo de la sugerencia, como «La ruta tiene 90 ms de latencia y 2 % de pérdida. BBR en una ruta así suele subir mucho la velocidad de TCP.»

| Opción | Qué hace | Para qué servidor sirve |
| --- | --- | --- |
| BBR | Cambia el algoritmo de control de congestión a BBR. El control de congestión decide con qué rapidez envía datos TCP. BBR suele ser más rápido en rutas largas y con pérdidas | Ambos |
| Búferes de red | Aumenta el búfer de TCP y UDP hasta 32 megabytes para que la velocidad no se pierda en una ruta larga. Los valores actuales mayores no se reducen | Ambos |
| Archivos abiertos | Sube el límite de archivos y conexiones abiertas a la vez. Cada conexión de usuario cuenta como un «archivo abierto» | Servidor con muchos usuarios |
| Cola de conexiones entrantes | Alarga la cola de conexiones nuevas para que no se rechace ninguna conexión cuando muchos usuarios se conectan a la vez | Servidor de origen |
| Reutilizar conexiones cerradas | Vuelve a usar los puertos de salida de conexiones recién cerradas (`TIME_WAIT`) para que no se agoten | Servidor de destino |
| Sondeo de MTU | Si los paquetes grandes se pierden en la ruta, TCP encuentra solo un tamaño más pequeño | Ambos, sin riesgo |
| Menor latencia | Activa TCP Fast Open y no empieza desde cero una conexión que ha estado un rato inactiva | Ambos |

Piensa en el búfer como un balde: en una ruta con un tiempo de ida y vuelta largo, el servidor debe mantener más datos en camino para que la línea se mantenga llena. Si el balde es pequeño, el servidor espera y la velocidad baja. Después de medir la ruta, el panel indica el número exacto: «Para llenar esta ruta se necesitan unos ... de búfer, pero el límite actual es ...».

:::note[El MTU no cambia]
El MTU es el tamaño máximo de un paquete en la interfaz de red. El panel no cambia el MTU, porque un valor incorrecto puede cortar tu acceso al servidor. Si tienes problemas con paquetes grandes, activa «Sondeo de MTU».
:::

## Revertir todo

«Restaurar valores originales» desactiva todas las opciones y vuelve a escribir los valores que estaban en el servidor antes del primer cambio. Si desactivas una opción y pulsas «Aplicar cambios», solo vuelve esa.

## Si no se aplicó

- **«Este servidor no permite cambiar los ajustes del kernel (normalmente servidores LXC u OpenVZ). No cambió nada.»** Los servidores baratos suelen ser contenedores, es decir, varios servidores virtuales sobre un kernel compartido. En estos servidores solo el proveedor puede cambiar los ajustes del kernel. Si la sección «Comprobación del servidor y la ruta» ya dijo que el servidor es un contenedor, es probable que la aplicación se rechace.
- **«El kernel de este servidor no tiene BBR, así que no cambió nada.»** Actualiza el kernel del servidor o continúa sin BBR.
- **«El nodo de este servidor está desactualizado ...»** Primero [actualiza el nodo](../maintenance/#actualizar-los-nodos).

## Avanzado

El panel escribe los ajustes en estos archivos del servidor para que permanezcan después de reiniciar: `/etc/sysctl.d/90-tunnelsaz.conf`, `/etc/modules-load.d/tunnelsaz-bbr.conf` (solo para BBR) y `/etc/security/limits.d/90-tunnelsaz.conf` (solo para «Archivos abiertos»). El valor original de cada ajuste también se guarda en la carpeta del nodo.

Antes de [eliminar el nodo](../maintenance/#desinstalación) de un servidor, primero pulsa «Restaurar valores originales». Eliminar el nodo no borra estos archivos, así que los ajustes permanecen en el servidor.

## Siguiente paso

Para ver cuánto efecto tienen los ajustes, mira [Medir velocidad y estabilidad](../performance/).
