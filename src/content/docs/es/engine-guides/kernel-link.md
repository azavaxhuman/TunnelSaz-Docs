---
title: Kernel Link
description: Kernel Link crea un enlace en el núcleo de Linux.
---

Kernel Link crea un enlace en el núcleo de Linux. Este enlace no añade cifrado al tráfico.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

Los métodos `gre`, `ipip`, `gre-udp`, `ipip-udp`, `sit` e `ip6ip6` están disponibles según la versión de IP. Para `ip6ip6`, ambos servidores deben tener IPv6 pública. En los métodos `gre-udp` e `ipip-udp`, revisa el puerto de control UDP.

## Elegir el método según la versión de IP

| Método | Dirección externa de los dos servidores |
| --- | --- |
| `gre` e `ipip` | Ambos servidores deben tener IPv4 y la red debe permitir el protocolo elegido. |
| `gre-udp` e `ipip-udp` | Ambos servidores deben tener IPv4. La comunicación entre los dos servidores usa UDP. |
| `sit` | El enlace se crea sobre una ruta IPv4 entre los dos servidores. |
| `ip6ip6` | Ambos servidores deben tener IPv6 pública. |

El panel pone una dirección interna en los dos extremos del enlace. El programa debe ejecutarse en el propio servidor de destino y aceptar las peticiones que llegan por el enlace. Si solo responde en la dirección local de ese servidor, revisa la dirección de escucha del programa.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `Kernel Link`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si la opción está desactivada, revisa la versión de IP del túnel y la dirección de ambos servidores. Si el túnel da error, mira si el firewall y el núcleo de ambos servidores aceptan el método elegido.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
