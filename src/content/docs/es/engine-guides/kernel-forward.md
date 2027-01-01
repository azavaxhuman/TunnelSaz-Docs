---
title: Kernel Forward
description: Kernel Forward está disponible en el formulario de túneles con el método nat.
---

Kernel Forward está disponible en el formulario de túneles con el método `nat`. Usa `nftables` y no añade cifrado por sí mismo.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

Antes de crear, comprueba que `nftables` esté disponible en el servidor de origen.

## Diferencias con Kernel Link y el reenvío de puertos

Kernel Forward pone reglas de reenvío de puertos en el servidor de origen. El servidor de destino no ejecuta un programa aparte para el túnel en este método. Por eso, la dirección y el puerto de destino deben ser accesibles **directamente desde el servidor de origen**. Comprueba este punto antes de crear.

Kernel Link crea un enlace de red entre dos servidores. Si quieres gestionarlo con un solo servidor, usa el [reenvío de puertos](../../port-forward/).

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige `Kernel Forward`.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si el servicio no responde, primero conéctate desde el servidor de destino a la dirección y al puerto del programa. Después comprueba el acceso del usuario al puerto de entrada del servidor de origen.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
