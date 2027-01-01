---
title: Paqet y Paqet Plus
description: Paqet y Paqet Plus usan los dos kcp.
---

Paqet y Paqet Plus usan los dos `kcp`. Paqet Plus tiene más ajustes para la conexión. El panel presenta estos dos motores como experimentales.

Paqet está en todos los planes, y Paqet Plus en los planes Pro y Plus.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

En «Motor del túnel», elige `Paqet` o `Paqet Plus` y, en «Transporte», elige `kcp`. Para comparar, prueba el mismo servicio con los ajustes predeterminados en una ruta de prueba.

## Diferencia entre Paqet y Paqet Plus

Paqet Plus tiene opciones para varias conexiones en paralelo y más ajustes como `MTU`. Para comparar, empieza en los mismos dos servidores con un servicio de prueba idéntico y mide primero los valores predeterminados de cada versión.

El puerto de control debe estar libre y ser al menos `1024`. Si has puesto la versión de IP en `IPv4`, la dirección del servidor de destino también debe ser IPv4. Comprueba estos dos puntos antes de cambiar los ajustes de velocidad.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. En «Tipo de túnel», elige «Directo».
3. En «Motor del túnel», elige Paqet o Paqet Plus.
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si una de las opciones no conecta, revisa el registro en los dos servidores. El acceso con una conexión TCP normal no basta por sí solo como criterio para saber si esta ruta funciona.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
