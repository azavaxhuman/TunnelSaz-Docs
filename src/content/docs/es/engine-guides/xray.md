---
title: Xray y Xray Reverse
description: Con Xray, el servidor de origen inicia la conexión.
---

Con Xray, el servidor de origen inicia la conexión. Con Xray Reverse lo hace el servidor de destino. En los dos casos, el usuario se conecta al servidor de origen.

## Antes de crear

Ten dos servidores conectados al panel. Asegúrate de que el servidor de destino pueda acceder a la dirección y al puerto de destino del servicio.

En «Transporte» puedes elegir `reality`, `xhttp`, `ws` o `grpc` según tu ruta. Para una ruta TLS normal, `ws` es una opción para empezar. En la primera prueba, deja los ajustes avanzados en el valor sugerido.

## Diferencia entre los métodos de transporte

| Método | ¿En qué se diferencia? |
| --- | --- |
| `ws` | La comunicación pasa por WebSocket sobre TLS. Si tienes un reverse proxy, la ruta WebSocket debe ser la misma en el panel y en el proxy. |
| `xhttp` | La comunicación se establece con peticiones XHTTP. |
| `grpc` | La comunicación pasa por gRPC sobre TLS. Si hay un proxy entre los dos servidores, debe admitir gRPC. |
| `reality` | Es otra forma de establecer la comunicación VLESS y no necesita un certificado TLS aparte para el propio túnel. |

Si el error es de certificado o de SNI, revisa el nombre de dominio y los ajustes del certificado de ese mismo túnel. El certificado propio del panel es para la conexión del navegador al panel.

Si no conoces los nombres de los métodos de transporte de este motor, mira su significado sencillo en [Cómo se llaman los métodos de transporte en palabras sencillas](../../engines/#nombres-de-los-métodos-de-transporte-en-lenguaje-sencillo).

## Crear el túnel

1. En «Túneles», pulsa «Crear túnel» e indica los dos servidores.
2. Elige el tipo de túnel según la dirección de la conexión de tu red.
3. En «Motor del túnel», elige Xray para «Directo» y Xray Reverse para «Inverso».
4. Revisa el método de transporte, el puerto de entrada y la dirección y el puerto de destino. Si el panel pide un puerto de control para este método, revísalo en el paso «Conectar».
5. En «Revisar», pulsa «Crear túnel».

Los detalles de cada paso están en [Crear el primer túnel](../../quickstart/).

## Comprobar el resultado

En «Túneles», mira el estado del túnel. Luego conéctate desde el lado del usuario al puerto de entrada del servidor de origen y comprueba la respuesta del programa de destino.

Si en el modo inverso no conecta, comprueba primero el acceso del servidor de destino al puerto de control del servidor de origen. Después lee el registro de los dos servidores.

## Siguiente paso

Para comparar este túnel con otros, mira [Medir la velocidad y la estabilidad](../../performance/).
