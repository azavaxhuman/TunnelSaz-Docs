---
title: Ajustes de red y acceso
description: Configura la dirección, el puerto y el certificado del panel, y aprende desde qué servidor empieza cada conexión.
---

Esta página explica cómo cambiar el puerto, la ruta y el certificado HTTPS del panel, y desde dónde empieza cada conexión entre servidores. En el ejemplo fijo de la guía, el servidor del panel es el mismo servidor de Irán.

## Cambiar la dirección o el HTTPS del panel

Entra con la cuenta de propietario. Si cambias el puerto, el puerto nuevo debe estar libre en el servidor del panel y tu navegador debe poder llegar a él.

1. Abre «Configuración».
1. Ve a la pestaña «Ajustes del panel».
1. Pulsa «Cambiar ajustes del panel».
1. Cambia la opción que quieras modificar. La tabla de abajo dice qué pide cada opción.
1. Pulsa «Revisar el cambio».
1. Mira la dirección de vista previa. Si ha cambiado, pulsa «Copiar dirección» y guárdala.
1. Pulsa «Aplicar y reiniciar el panel».

| Opción | ¿Qué escribes? |
| --- | --- |
| «Ruta oculta» | La última parte de la dirección del panel. Con «Ruta aleatoria» el panel crea una ruta por su cuenta. |
| «Puerto del panel» | El puerto por el que el navegador se conecta al panel. |
| «Certificado HTTPS» | «Certificado propio del panel» o «Mis archivos de certificado». En el segundo caso, escribe en el propio servidor del panel la ruta completa del archivo de certificado y del archivo de clave privada. |

:::tip[¿De qué partes se compone la dirección del panel?]
La dirección del panel tiene esta forma: `https://IP_IR:PORT/PATH/`. `IP_IR` es la dirección del servidor de Irán, `PORT` es el «Puerto del panel» y `PATH` es la «Ruta oculta». Si el puerto del panel es `8443` y la ruta oculta es `my-secret-path`, la dirección queda `https://IP_IR:8443/my-secret-path/`, donde `IP_IR` es la IP de tu propio servidor de Irán. Sin la ruta oculta, el panel muestra `404` en lugar de la página de inicio de sesión, como una casa cuya puerta solo conoce su dueño.

El certificado HTTPS es también el carné de identidad del panel. Con él, el navegador se asegura de que habla con el propio panel y de que nadie lee la conversación por el camino.
:::

### HTTPS del panel

Si eliges «Certificado propio del panel», el panel crea un certificado autofirmado. Cuando el navegador avise del certificado, antes de entrar comprueba la huella digital del certificado por una vía en la que confíes.

Si usas tu propio certificado, la «Ruta del archivo de certificado» debe apuntar al archivo de la cadena completa del certificado en el servidor. En la «Ruta del archivo de clave privada» escribe solo la ruta del archivo. Así puedes ver el estado del certificado actual en el servidor del panel.

```sh
sudo tunnelsaz-panel tls show
```

### Comprobar el resultado

Después de que el panel arranque, abre la dirección nueva en el navegador y entra. Los túneles se ejecutan en los nodos y siguen funcionando durante el reinicio del panel.

Si la dirección nueva no se abre, revisa el puerto y la ruta al final de la dirección. Si el panel no arranca con los ajustes nuevos, vuelven los ajustes anteriores. Así puedes ver el estado y la dirección actual en el servidor.

```sh
sudo tunnelsaz-panel status
sudo tunnelsaz-panel path show
```

## Conexiones y puertos

| Conexión | ¿De dónde a dónde? | ¿Qué puerto debes revisar? |
| --- | --- | --- |
| Abrir el panel | Del navegador al servidor del panel | El puerto HTTPS del panel |
| Gestionar el servidor | Del servidor del panel al nodo de cada servidor | El «Puerto del nodo», por defecto `28443/tcp` |
| Establecer el túnel | En el túnel directo, del servidor de origen al servidor de destino. En el túnel inverso, del servidor de destino al servidor de origen. | El puerto de control y su protocolo |
| Llegada del usuario al servicio | Del usuario al servidor de origen, y después del servidor de destino a la dirección de destino | El puerto de entrada y el puerto de destino |

Si el panel no llega a uno de los servidores, revisa el «Puerto del nodo» desde el servidor del panel. Si el usuario no llega al servicio, pruébalo desde el lado del usuario. [Solución de problemas de conexión](../troubleshooting/) explica los dos casos.

## Otras secciones de la configuración

- En «Aviso de Telegram» puedes enviar los mensajes del panel a tu propio bot. Mira [Aviso de Telegram](../telegram-alerts/).
- «Actualizaciones, copias y hora» muestra la información de la versión del panel y los ajustes de la copia de seguridad. Mira [Copias de seguridad y actualización](../maintenance/).
- Para crear una cuenta de compañero y cambiar los permisos, mira [Gestión de administradores del panel](../panel-admins/).
- En «Zona horaria y calendario», en la pestaña «Actualizaciones, copias y hora», elige la zona horaria y el calendario (jalali o gregoriano) que usa el panel en todas las fechas. El inicio de cada día y de cada mes en las estadísticas y la puesta a cero periódica también lo siguen. Con «Automático», el panel en persa usa el calendario jalali y los demás idiomas el gregoriano.

## Siguiente paso

Configura la apariencia del panel y tu propia contraseña en [Apariencia y cuenta de usuario](../account/).
