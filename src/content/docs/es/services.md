---
title: Gestión de servicios y túneles
description: Editar un servicio y un túnel, añadir un segundo túnel, nueva clave, reinicio, prueba y eliminación.
---

Esta página explica lo que haces con tus servicios y túneles después de [Crear el primer túnel](../quickstart/). Después de leerla sabrás cómo cambiar el puerto de un servicio, cómo añadir un segundo túnel y qué hace cada botón del menú del túnel.

Recordatorio: un **servicio** es lo que creas con «Crear túnel»: un nombre, sus puertos y uno o varios túneles. Un **túnel** es el camino que recorre el tráfico de ese servicio desde el servidor de origen hasta el servidor de destino. Cada servicio puede tener varios túneles, como varias carreteras entre dos ciudades.

## La página «Túneles»

La página «Túneles» lista todos los servicios. Con el filtro «Estado» ves solo los servicios que «Requiere revisión» u «Operativo». Con el filtro de servidor, ves solo los servicios de un servidor de origen. Pulsa sobre un servicio para abrirlo y ver sus túneles.

En cada servicio, el túnel de color es la ruta actual del tráfico y lleva la etiqueta «Ruta actual». Los demás túneles están «En espera». Las otras etiquetas significan:

- **«Túnel preferido»:** el primer túnel del orden, al que va primero el tráfico en la [Ruta de respaldo automática](../failover/).
- **«En el balanceo de carga» y «Fuera del balanceo de carga»:** solo en un servicio que tiene [balanceo de carga](../load-balancing/).
- **«Fuera de los límites del plan»:** el plan actual no admite este túnel ([Planes](../plans/)).

### Tráfico de cada servicio y cada túnel

Junto a cada servicio y en la tarjeta de cada túnel aparecen por separado la «Descarga» y la «Subida» de las últimas 24 horas. La descarga son los datos que llegaron al usuario y la subida, los que el usuario envió.

El servidor de origen cuenta esto en los puertos del servicio, igual para todos los motores. Solo cuentan los datos del propio usuario: el cifrado del túnel, los mensajes de comprobación y los paquetes que la red vuelve a enviar no están en este número. Por eso el número de tu proveedor puede ser un poco mayor, ya que él también cuenta todo eso.

### Límite de datos y puesta a cero del uso

El panel muestra lo que ha usado cada servicio y cada túnel desde la última puesta a cero. Hay tres opciones para ello. «Gráfico de uso» tiene su propio botón en la tarjeta del túnel y el resto está en el menú ⋯ del servicio o túnel:

- **«Gráfico de uso»:** el gráfico de ese servicio o túnel a lo largo del tiempo.
- **«Límite de datos»:** escribe el límite en gigabytes y, si quieres, haz que el uso vuelva a cero cada día, semana o mes. El límite está en Pro y Plus, pero la puesta a cero periódica funciona en todos los planes.
- **«Restablecer uso»:** el uso se cuenta desde cero a partir de este momento. Los gráficos se quedan, salvo que actives también «Borrar también los gráficos». Poner a cero un servicio también pone a cero sus túneles.

Cuando se agota un límite ves la etiqueta «Cerrado por límite de datos» y ocurre esto:

- **El límite de un servicio:** se cierran todos sus túneles.
- **El límite de un túnel:** con [Respaldo automático](../failover/) y [Balanceo de carga](../load-balancing/) solo se cierra ese túnel y los demás siguen. En modo manual, o cuando el servicio tiene un solo túnel, se cierra el servicio.

Para cerrar todo el servicio cuando un túnel agota su límite, abre la ventana del modo del servicio desde su menú y elige «Cerrar todo el servicio» en «Cuando un túnel agota su límite de datos». Para abrirlo de nuevo, sube el límite o pon el uso a cero. El propio servidor de origen guarda el límite, así que funciona también con el panel apagado.

## Editar el servicio y los puertos

En la tarjeta del servicio, pulsa «Editar este servicio». Aquí cambias el nombre del servicio, el protocolo (`TCP`, `UDP` o `TCP+UDP`) y los puertos. Cada fila de puerto tiene un puerto de entrada en el servidor de origen y una dirección y un puerto de destino. Si dejas vacíos la dirección y el puerto de destino, se usan `127.0.0.1` y el mismo número del puerto de entrada.

El servidor de destino se conecta exactamente a la dirección y al puerto que escribas aquí. Si el programa está en el propio servidor de destino y solo escucha en `127.0.0.1`, pon también `127.0.0.1` como dirección objetivo. Si solo escucha en otra IP, escribe esa IP.

Después de guardar, los cambios se envían al servidor de origen y a los servidores de destino, y el túnel activo se corta durante unos segundos.

Si otro programa en el servidor de origen ha ocupado un puerto, el formulario escribe debajo de esa fila «Este puerto está abierto en el servidor de origen. Puede que lo esté usando otro programa.». Elige otro puerto o mira [Puerto ocupado](../troubleshooting/tunnels/).

## Añadir un segundo túnel a un servicio

Al final de la lista de túneles de cada servicio está el botón «Añadir túnel». La ventana «Añadir túnel» pregunta el servidor de destino, el motor y sus ajustes. No pregunta los puertos, porque son del propio servicio.

El túnel nuevo se queda «En espera» y no lleva tráfico hasta que hagas una de estas cosas:

- Pulsa «Cambiar a este túnel» en su tarjeta (en modo «Manual»).
- Cambia el [modo del servicio](../failover/) a «Ruta de respaldo automática» o «Balanceo de carga entre túneles» para que el segundo túnel también entre en uso.

El número de túneles de cada servicio depende del plan. El plan gratuito tiene 2 túneles por servicio. La tabla completa está en [Planes](../plans/).

## Cambiar a otro túnel

En modo «Manual», en la tarjeta de cada túnel listo hay un botón «Cambiar a este túnel». Antes de cambiar, el panel avisa:

> Las conexiones actuales se cortan y los usuarios se vuelven a conectar. Si el túnel nuevo no arranca, el servidor de origen vuelve por sí mismo al túnel anterior.

Después del cambio ves uno de estos tres mensajes: «Cambio completado. El tráfico ya pasa por el nuevo túnel.», «El servidor de origen no pudo iniciar el nuevo túnel y volvió al anterior.» o «Se desconoce el resultado del cambio. El panel mantuvo activo el túnel anterior.». Si ves uno de los dos últimos mensajes, mira [El cambio manual no se realizó](../troubleshooting/failover/).

En el modo «Ruta de respaldo automática» este botón no está, porque decide el propio servidor de origen. Todos los cambios, manuales y automáticos, se registran en el «Historial de cambios de túnel» del menú del servicio.

## Menú de cada túnel

La tarjeta de cada túnel tiene un botón «Registros» que muestra las líneas recientes del registro del túnel en el servidor de origen o en el servidor de destino ([Registros](../logs/)). Al lado están «Gráfico de uso» y «Editar este túnel». Las demás acciones están en el menú ⋯ de la tarjeta:

| Opción | Qué hace |
| --- | --- |
| Prueba de velocidad | Prueba una de [tus configuraciones](../configs/#probar-desde-dentro-del-túnel) desde dentro de este mismo túnel. Solo en servicios TCP y en los planes Pro y Plus |
| Reiniciar | Vuelve a ejecutar el programa del túnel |
| Reinicio programado | Repite lo mismo cada cierto número de minutos |
| Eliminar túnel | Quita el túnel |

**«Editar este túnel»:** Cambia el motor, el método de transporte y los ajustes del túnel. Los cambios se envían a ambos servidores y, si el túnel está activo, vuelve a arrancar.

Si la comprobación de estado ve un túnel en mal estado, su tarjeta muestra un recuadro amarillo con el motivo del fallo. El botón «Actualizar estado» de ese mismo recuadro vuelve a preguntar ahora mismo el estado del túnel.

### Nueva clave

Para que solo tus dos servidores puedan conectarse entre sí, los motores tienen una clave o contraseña que el panel ha creado por su cuenta. Si crees que esa clave se ha filtrado, pulsa el botón «Nueva clave» en «Editar túnel». El panel dice:

> Todas las claves y contraseñas que el panel ha creado para el túnel 1 se crean de nuevo y se envían a ambos servidores. El túnel se corta y se vuelve a conectar una vez durante unos segundos. Los puertos y los ajustes que has introducido tú no cambian.

### Reiniciar

Reiniciar significa apagar y volver a encender el programa del túnel, como apagar y encender el módem cuando se atasca internet. En la ventana «Reiniciar túnel 1» elige si se hace en «Ambos servidores», o solo en el «Servidor de origen» o el «Servidor de destino». Las conexiones abiertas de ese túnel se cortan durante unos segundos y los ajustes no cambian.

Reiniciar no enciende un túnel que no se está ejecutando en ese servidor. Para reiniciar todos los túneles de un servicio a la vez, pulsa «Reiniciar servicio» en el menú del servicio.

### Reinicio programado

Algunos motores se vuelven lentos después de varias horas de funcionamiento y un reinicio los arregla. El «Reinicio programado» hace esto de forma automática. En el menú del túnel o en el menú del servicio, escribe «Cada cuántos minutos» entre 10 y 10080 minutos (una semana) y pulsa «Guardar programación».

- En el túnel, en cada turno solo se reinicia ese mismo túnel en el servidor de origen y en el servidor de destino.
- En el servicio, en cada turno se reinician todos los túneles del servicio y se omite el túnel que no está encendido.
- La programación la ejecuta el propio panel, no el nodo. Si el panel está apagado, los reinicios tampoco se hacen.
- La ventana muestra el «Próximo turno» y el resultado de la «Última ejecución».

Un intervalo corto vuelve inestables las conexiones de los usuarios. Empieza con varias horas y acórtalo solo si hace falta.

## Eliminar un túnel o un servicio

- **«Eliminar túnel»:** solo aparece en el menú para un túnel que no es ahora mismo la ruta actual del tráfico. Si quieres eliminar el túnel activo, primero cambia a otro túnel. Al eliminarlo, también se libera el puerto de control del túnel.
- **«Eliminar servicio»:** en el menú del servicio. Se eliminan el servicio y todos sus túneles, y su tráfico se corta.
- **«Eliminar servicios»:** con «Acciones en lote» en la página «Túneles» elimina varios servicios a la vez. Sus túneles se quitan de ambos servidores.

## Si el panel dice que el estado del servidor es más reciente

Si has restaurado el panel desde una copia de seguridad antigua, puede que los servidores tengan túneles creados o cambiados después de esa copia. En este caso el panel no cambia nada en el servidor y escribe en el servicio «El estado del servidor es más reciente que el estado del panel (por ejemplo, tras restaurar una copia de seguridad). Hasta que lo confirmes, el panel no lo cambia.».

Si quieres que prevalezca el estado de la copia de seguridad, pulsa «Reemplazar por el estado del panel». Se perderá cualquier cambio que se haya aplicado en ese servidor después de la copia. Si necesitas los cambios recientes, no pulses el botón y vuelve a crear esos mismos cambios en el panel.

## Avanzado

### Cuando el servidor de origen no está conectado

Si el servidor de origen de un servicio no está conectado al panel, el panel escribe sobre ese servicio: «El servidor de origen «servidor de Irán» no está conectado. Los túneles funcionan en los servidores, pero no se ve el estado reciente y no se puede cambiar.». Los túneles funcionan porque el [nodo](../what-is-a-node/) los mantiene encendidos incluso sin el panel. Solo que no puedes enviar ningún cambio reciente.

## Siguiente paso

Para que el segundo túnel entre en uso de forma automática, lee [Ruta de respaldo automática](../failover/).
