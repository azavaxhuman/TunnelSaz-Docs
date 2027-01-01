---
title: Panel de control y estadísticas
description: Mira de un vistazo si los servidores y los túneles funcionan bien, y cuánto tráfico tiene cada servicio.
---

El panel de control (dashboard) es la primera página que ves después de entrar en el panel. Esta página explica qué muestra cada sección del panel de control y la página «Estadísticas». Después de leerla, en unos segundos sabrás si todo funciona correctamente o adónde debes ir.

## Los cuatro números de arriba de la página

| Número | Significa |
| --- | --- |
| Servidores conectados | Cuántos servidores de todos están ahora conectados al panel. Por ejemplo, «2 de 3» significa que uno no está conectado |
| Túneles activos | Cuántos túneles llevan ahora mismo el tráfico de los usuarios |
| Servicios operativos | Cuántos servicios tienen ahora al menos un túnel activo que lleva su tráfico y no están detenidos por el plan actual |
| Tráfico de las últimas 24 horas | El volumen de tráfico que todos los servicios han movido en las últimas 24 horas |

## ¿Funciona bien o no?

Debajo de los números aparece uno de estos dos títulos:

- **«Todo funciona correctamente»:** ningún servidor está desconectado y ningún túnel tiene error. No hace falta hacer nada.
- **«Hay elementos que revisar»:** aparece una lista de problemas, como «1 servidor no está conectado», «1 servicio no tiene túnel activo» o «1 túnel tiene error». Junto a cada elemento, el botón «Comprobar» te lleva a ese mismo servidor o servicio.

Cualquier problema que veas aquí, búscalo en [Solución de problemas](../troubleshooting/) con el mismo texto del panel.

## Gráfico de tráfico

El gráfico «Tráfico» muestra el volumen de tráfico de todos los servicios en el intervalo que elijas arriba: «1 hora», «24 horas», «7 días» o «30 días». «Pico» es la velocidad máxima vista en ese intervalo. Tiene dos líneas separadas: «Descarga» son los datos que llegaron a los usuarios y «Subida», los que enviaron los usuarios.

Debajo del gráfico aparece la lista «Tráfico por servicio». Con la opción «Agrupar tráfico por» puedes ver en su lugar el «Tráfico por servidor de origen», es decir, el tráfico de todos los servicios que has creado en cada servidor de origen, sumado.

:::note[¿Cuánto tiempo se guarda el tráfico?]
El panel guarda el tráfico de las últimas 24 horas minuto a minuto y el de los últimos 30 días hora a hora. Después solo queda el total de cada día, que se guarda unos dos años. Los intervalos de más de 30 días están en la página «Estadísticas».
:::

## Mapa y rutas de los túneles

En el mapa, cada servidor es un punto: «Servidor del panel», «Otro servidor» y los servidores «Desconectado» tienen cada uno su propio color. Un servidor cuyo país no se conoce no aparece en el mapa. Elige el país de cada servidor desde «Editar» en la página de ese mismo servidor ([Gestión de servidores](../servers/#editar-servidor)).

La sección «Rutas de túneles» dibuja cada túnel como una línea desde el servidor de origen hasta el servidor de destino. Una línea llena significa que ese túnel está dando servicio ahora mismo y tiene la etiqueta «Activo». El túnel que está preparado pero en espera tiene la etiqueta «De respaldo», y el túnel que no funciona está en rojo.

## Eventos recientes

«Eventos recientes» dice los últimos cambios de túnel y las últimas variaciones del balanceo de carga, como «Cambio automático por caída del túnel» o «Balanceo de carga: el túnel vuelve a estar sano». Junto a cada evento aparece también su resultado: «Listo», «Revertido» o «Falló». El significado de cada resultado está en [Solución de problemas de respaldo y balanceo de carga](../troubleshooting/failover/).

## Página «Estadísticas»

El botón «Estadísticas completas» o el menú «Estadísticas» abre una página con más detalles. Tiene tres partes.

- **«Uso a lo largo del tiempo»:** elige un intervalo de una hora a un año, o dos días en el calendario. El gráfico se puede dividir por servicio, túnel, servidor de origen, motor o reenvío de puertos, y verse como «Barras», «Área» o «Anillo». Con «Comparar con el periodo anterior» ves si el uso ha subido o bajado respecto al mismo tiempo anterior. Pulsa un servicio para ver la parte de cada uno de sus túneles.
- **«Uso y límites de los servicios»:** lo que ha usado cada servicio y cada túnel desde la última vez que lo pusiste a cero, y su límite de datos si lo tiene. Mira [Límite de datos y puesta a cero del uso](../services/#límite-de-datos-y-puesta-a-cero-del-uso).
- **«Reenvío de puertos»:** el consumo de cada [Reenvío de puertos](../port-forward/), en orden de la parte que ha consumido de su límite de datos. Pulsa uno para abrir su gráfico.

Deja el puntero sobre un número para ver su valor exacto en unidades de 1024 y de 1000. El panel cuenta con 1024, así que un archivo que una web llama «262 MB» son 250 MB en el panel.

## Siguiente paso

Para las tareas diarias en cada servidor, lee [Gestión de servidores](../servers/).
