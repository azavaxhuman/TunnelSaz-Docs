---
title: Inicio de sesión en el panel
description: Paneles que no se abren en el navegador, contraseñas o códigos de acceso que no se aceptan y paneles que solo dejan ver.
sidebar:
  order: 5
---

Todos los comandos de esta página se ejecutan en el servidor del panel, con el usuario `root` o con `sudo`.

## La página del panel no abre

**Síntoma:** El navegador espera un tiempo y luego da un error como `ERR_CONNECTION_TIMED_OUT` o `This site can't be reached`.

**Por qué ocurre:**

1. El cortafuegos del servidor del panel, o el del proveedor de alojamiento, tiene cerrado el puerto HTTPS del panel.
1. El panel está apagado.
1. Has escrito mal la dirección o el puerto.

**Qué hacer:**

1. Mira si el panel está encendido y cuál es su dirección correcta:

   ```sh
   sudo tunnelsaz-panel status
   ```

   La línea `Panel:` debe ser `active`. Las líneas `URL:` muestran la dirección completa del panel. Cópiala entera.

1. Si `Panel:` es algo distinto de `active`, mira el registro del panel:

   ```sh
   sudo tunnelsaz-panel logs
   ```

1. Mira el puerto del panel y, si ufw está encendido, asegúrate de que está abierto:

   ```sh
   sudo tunnelsaz-panel port show
   sudo ufw status
   ```

   Si el proveedor de alojamiento también tiene cortafuegos, abre ese mismo puerto allí también.

**Cómo saber que está bien:** Se abre la página «Iniciar sesión en TunnelSaz».

## El navegador da `404`

**Síntoma:** La página abre pero solo ves `404` o `Not Found`.

**Por qué ocurre:** El panel solo abre bajo una ruta oculta, por ejemplo `https://IP_IR:PORT/PATH/`, donde `PATH` es la «Ruta oculta». Esa ruta se mantiene oculta a propósito para que alguien que solo tiene la IP del servidor no encuentre la página de inicio de sesión. Si abres la dirección sin la ruta o con una ruta antigua, recibes `404`.

**Qué hacer:** Mira la dirección completa en el servidor del panel y abre esa misma:

```sh
sudo tunnelsaz-panel path show
```

**Cómo saber que está bien:** Se abre la página «Iniciar sesión en TunnelSaz».

## El navegador muestra un aviso de seguridad

**Síntoma:** Chrome dice `Your connection is not private` u otro navegador muestra un aviso parecido.

**Por qué ocurre:** El certificado predeterminado del panel es autofirmado, es decir, el panel lo ha creado él mismo y ninguna empresa lo ha validado. Para tu propio panel esto no es un problema.

**Qué hacer:** Sigue los pasos de [Después de la instalación](../../install-panel/#después-de-la-instalación): compara la huella digital del certificado con la salida de la instalación y después pulsa `Advanced` y `Proceed`. Si tienes un dominio y no quieres ver este aviso, da al panel un certificado válido de ese dominio. Mira [Ajustes](../../configuration/#cambiar-la-dirección-o-el-https-del-panel).

**Cómo saber que está bien:** Se abre la página de inicio de sesión.

## «El nombre de usuario o la contraseña no son correctos.»

**Síntoma:** En la página de inicio de sesión aparece este mensaje.

**Por qué ocurre:** Has escrito mal la contraseña o el nombre de usuario. Si debajo del campo de contraseña aparece «El bloqueo de mayúsculas está activado.», es por eso.

**Qué hacer:** Si has olvidado la contraseña, pon una contraseña nueva en el servidor del panel:

```sh
sudo tunnelsaz-panel admin reset-password
```

Si tienes varios administradores, indica también el nombre del administrador con `--user NAME`. Este comando muestra los nombres de los administradores:

```sh
sudo tunnelsaz-panel admin list
```

**Cómo saber que está bien:** Entras en el panel con la contraseña nueva.

## «Demasiados intentos fallidos.»

**Síntoma:** En la página de inicio de sesión aparece este mensaje: «Demasiados intentos fallidos. Vuelve a intentarlo en unos minutos.»

**Por qué ocurre:** Después de varios intentos fallidos, el panel bloquea el acceso un tiempo para que nadie pueda probar contraseñas una por una.

**Qué hacer:** Espera unos minutos e inténtalo otra vez con la contraseña correcta. Si no sabes la contraseña, mira la sección anterior.

**Cómo saber que está bien:** Después de unos minutos el mensaje no aparece y entras.

## El código de la app de autenticación no se acepta

**Síntoma:** Después del usuario y la contraseña aparece «El código no es correcto o ya se usó. Escribe el código nuevo de la app.». O se ha perdido el teléfono donde estaba la app de autenticación.

**Por qué ocurre:**

1. El reloj del teléfono no está bien. El código de la app se calcula a partir del reloj.
1. Has usado un código anterior otra vez. Cada código se acepta una sola vez.
1. El teléfono se ha perdido o la app se ha borrado.

**Qué hacer:** Primero espera al siguiente código de la app y escríbelo. Pon el reloj del teléfono en «Automático». Si el teléfono se ha perdido, desactiva en el servidor del panel el inicio de sesión en dos pasos de ese administrador. En lugar de `USER` escribe el nombre del administrador:

```sh
sudo tunnelsaz-panel second-factor off USER
```

Después de entrar, vuelve a activar el inicio de sesión en dos pasos con el teléfono nuevo. Mira [Apariencia y cuenta](../../account/).

**Cómo saber que está bien:** Entras con el nombre de usuario y la contraseña y, si lo has vuelto a activar, con el código nuevo.

## «El reloj de este servidor está atrasado»

**Síntoma:** Arriba del panel aparece «El reloj de este servidor está atrasado» y cualquier cambio da este mensaje: «El reloj de este servidor está atrasado. Hasta que corrijas el reloj, en el panel solo se puede ver y no se puede cambiar nada.»

**Por qué ocurre:** El reloj del servidor del panel va atrasado respecto a la hora real. Normalmente porque la sincronización automática de la hora (NTP) está desactivada en el servidor.

**Qué hacer:** Activa en el servidor del panel la sincronización automática de la hora:

```sh
sudo timedatectl set-ntp true
```

Si este comando da un error de NTP, ejecuta primero esto y después otra vez el comando anterior:

```sh
sudo apt install systemd-timesyncd
```

**Cómo saber que está bien:** `timedatectl` muestra `yes` delante de `System clock synchronized:`. Unos minutos después actualiza la página del panel y el mensaje desaparece.

## Siguiente paso

Si has entrado pero la página «Licencia» muestra un aviso, mira [Solución de problemas de licencias](../license/).
