# Mi Nuevo Launcher

## Launcher de Minecraft Bedrock
**Creado con Exo Studios Launcher Creator**

---

## INSTRUCCIONES PASO A PASO

### PASO 1: Descomprimir el archivo

1. Localiza el archivo ZIP descargado
2. Haz **clic derecho** sobre el archivo
3. Selecciona **"Extraer aquí"** o **"Extraer todo..."**
4. Se creará una carpeta llamada `mi-nuevo-launcher`

---

### PASO 2: Subir a GitHub

1. Ve a **https://github.com** e inicia sesión
2. Haz clic en el botón verde **"New"** o **"Nuevo repositorio"**
3. Ponle un nombre (ejemplo: `mi-nuevo-launcher`)
4. Deja la opción **"Public"** seleccionada
5. **NO** marques "Add a README" (ya viene incluido)
6. Haz clic en **"Create repository"**

Ahora, para subir los archivos:

**Opción A - Desde la web (más fácil):**
1. En tu nuevo repositorio, haz clic en **"uploading an existing file"**
2. Arrastra TODOS los archivos de la carpeta `mi-nuevo-launcher` 
3. Haz clic en **"Commit changes"**

**Opción B - Con Git (más rápido):**
```bash
cd mi-nuevo-launcher
git init
git add .
git commit -m "Mi launcher"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/mi-nuevo-launcher.git
git push -u origin main
```

---

### PASO 3: Desplegar en Vercel

1. Ve a **https://vercel.com** e inicia sesión con GitHub
2. Haz clic en **"Add New..."** → **"Project"**
3. Busca tu repositorio `mi-nuevo-launcher` y haz clic en **"Import"**
4. En "Framework Preset" asegúrate que diga **"Next.js"**
5. Haz clic en **"Deploy"**
6. Espera 1-2 minutos mientras se construye

---

### PASO 4: Obtener tu URL

Una vez desplegado, Vercel te dará una URL como:
```
https://mi-nuevo-launcher.vercel.app
```

**¡Este es tu launcher!** Puedes:
- Abrirlo en cualquier navegador
- Compartir el link con otros
- Usarlo para crear la versión de escritorio con Tauri

---

## Estructura de archivos

```
mi-nuevo-launcher/
├── app/
│   ├── globals.css    ← Estilos del launcher
│   ├── layout.tsx     ← Configuración de la página
│   └── page.tsx       ← Tu launcher (código principal)
├── public/            ← Imágenes y recursos
├── package.json       ← Dependencias
├── next.config.js     ← Configuración de Next.js
├── tailwind.config.js ← Configuración de Tailwind
└── README.md          ← Este archivo
```

---

## Personalización

### Cambiar el fondo
Edita `app/page.tsx` y busca la línea con `backgroundImage`

### Cambiar colores
Edita `app/globals.css` y modifica las variables de color

### Cambiar textos
Edita `app/page.tsx` y busca el texto que quieras cambiar

---

## Información del proyecto

| Campo | Valor |
|-------|-------|
| **Nombre** | Mi Nuevo Launcher |
| **Versión** | 1.0.0 |
| **Autor** | Exo Studios |
| **Servidor** | Mi Servidor |
| **IP:Puerto** | localhost:19132 |

---

## Soporte

Si tienes problemas, revisa que:
1. Todos los archivos se subieron correctamente a GitHub
2. Vercel detectó el proyecto como Next.js
3. No hay errores en el log de Vercel

---

*Creado con Exo Studios Launcher Creator*
