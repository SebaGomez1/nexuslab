# Cómo configurar la imagen de vista previa para WhatsApp

## Opción 1: Usar Imgur (GRATIS y MÁS FÁCIL) ⭐ RECOMENDADO

1. Ve a https://imgur.com/upload
2. Arrastra tu imagen `public/algo asi.png`
3. NO necesitas crear cuenta
4. Una vez subida, haz clic derecho sobre la imagen → "Copiar dirección de imagen"
5. Vas a obtener una URL como: `https://i.imgur.com/abc123.png`
6. Copia esa URL y reemplázala en el `index.html` en las líneas 15-16 y 26

## Opción 2: Usar ImgBB (GRATIS, sin registro)

1. Ve a https://imgbb.com
2. Click en "Start uploading"
3. Sube tu imagen `public/algo asi.png`
4. Copia el "Direct link"
5. Pégalo en el `index.html`

## Opción 3: Usar Postimages (GRATIS)

1. Ve a https://postimages.org
2. Sube la imagen
3. Copia el "Direct link"
4. Actualiza el `index.html`

---

## Después de subir la imagen:

Actualiza el archivo `index.html` líneas 15-16 y 26:

**ANTES:**
```html
<meta property="og:image" content="/algo asi.png" />
<meta property="og:image:secure_url" content="/algo asi.png" />
```

**DESPUÉS:**
```html
<meta property="og:image" content="https://i.imgur.com/TU-URL-AQUI.png" />
<meta property="og:image:secure_url" content="https://i.imgur.com/TU-URL-AQUI.png" />
```

Y también línea 26:
```html
<meta name="twitter:image" content="https://i.imgur.com/TU-URL-AQUI.png" />
```

## ¿Por qué WhatsApp no muestra mi imagen local?

WhatsApp necesita que la imagen esté en una URL pública de internet, no puede acceder a archivos de tu computadora o servidor local.

---

**¿Prefieres que lo haga yo?** Solo dame la URL después de subirla a Imgur y yo actualizo el HTML por ti.
