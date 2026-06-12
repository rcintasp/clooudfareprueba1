# Clínica Dental Sonrisa Málaga

Plantilla de web estática profesional para Cloudflare Pages con formulario de contacto conectado a Cloudflare Pages Functions y envío de email mediante Resend.

## Qué es este proyecto

Este proyecto es una landing page moderna y responsive para un negocio local ficticio llamado **Clínica Dental Sonrisa Málaga**. Incluye una web estática en `public/` y una función serverless en `functions/api/contact.js` para enviar emails con Resend.

## Estructura de carpetas

- `public/` - Archivos estáticos de la web.
  - `index.html`
  - `styles.css`
  - `script.js`
- `functions/` - Funciones de Cloudflare Pages.
  - `api/contact.js`
- `.dev.vars.example` - Ejemplo de variables de entorno para desarrollo.
- `.gitignore` - Archivos excluidos del control de versiones.
- `package.json` - Scripts de desarrollo y dependencias.
- `README.md` - Documentación del proyecto.

## Cómo instalar dependencias

1. Abre una terminal en la carpeta `web-cloudflare-resend`.
2. Ejecuta:

```bash
npm install
```

## Cómo crear el archivo .dev.vars

Copia el ejemplo y rellena tus valores reales:

```bash
cp .dev.vars.example .dev.vars
```

## Cómo conseguir una API key en Resend

1. Regístrate en https://resend.com.
2. Ve a la sección de API Keys.
3. Crea una nueva clave y cópiala.

## Qué variables hay que configurar

En `.dev.vars` debes definir:

```text
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
CONTACT_FROM_EMAIL=Web Cliente <contacto@tudominio.com>
CONTACT_TO_EMAIL=correo-del-negocio@gmail.com
```

- `RESEND_API_KEY`: clave secreta de Resend.
- `CONTACT_FROM_EMAIL`: remitente del email.
- `CONTACT_TO_EMAIL`: destinatario del mensaje.

## Cómo probar en local

1. Asegúrate de tener instalada la CLI de Wrangler.
2. Crea `.dev.vars` a partir del ejemplo.
3. Ejecuta:

```bash
npm run dev
```

4. Abre la URL que te indica Wrangler (normalmente `http://127.0.0.1:8787`).
5. El formulario enviará datos a la ruta `/api/contact` en local.

## Cómo subir a GitHub

1. Inicializa un repositorio si no existe:

```bash
git init
```

2. Añade los archivos:

```bash
git add .
```

3. Crea un commit:

```bash
git commit -m "Plantilla Cloudflare Pages con formulario y Resend"
```

4. Sube a GitHub usando tu remoto.

## Cómo desplegar en Cloudflare Pages desde GitHub

1. Crea un proyecto en Cloudflare Pages.
2. Conecta tu repositorio de GitHub.
3. Configura:
   - Framework preset: **None**
   - Build command: (vacío)
   - Build output directory: `public`

4. En la configuración del proyecto, añade las variables de entorno.

## Dónde poner las variables de entorno en Cloudflare

En Cloudflare Pages, ve a `Settings > Environment variables` y añade:

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`

## Cómo conectar un dominio personalizado

1. Ve a la pestaña de `Custom domains` en Cloudflare Pages.
2. Añade tu dominio.
3. Sigue las instrucciones de DNS.

## Cómo probar el formulario en producción

1. Publica en Cloudflare Pages.
2. Abre la URL de la web.
3. Envía un mensaje desde el formulario.
4. Comprueba que recibes el email en la dirección definida en `CONTACT_TO_EMAIL`.

## Notas de seguridad

- No subas `.dev.vars` a GitHub.
- No pongas `RESEND_API_KEY` en el frontend.
- Usa un dominio verificado en Resend.
- Si comienza a llegar spam, añade Turnstile o reCAPTCHA.
