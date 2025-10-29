# Landing Page - TechnoForce

## 📁 Estructura del Proyecto

```
landingPage/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js          # JavaScript interactivo
├── README.md          # Este archivo
└── assets/
    ├── images/        # Imágenes del sitio
    └── videos/        # Videos del sitio
```

## 🖼️ Imágenes Necesarias

Para que la landing page funcione completamente, necesitas agregar las siguientes imágenes en la carpeta `assets/images/`:

### Imágenes Principales:
- **logo.png** (40x40px) - Logo de la empresa
- **hero-bg.jpg** (1920x1080px) - Imagen de fondo del hero
- **about-us.jpg** (800x600px) - Imagen del equipo o oficina

### Servicios:
- **service-web.jpg** (400x250px) - Desarrollo web
- **service-mobile.jpg** (400x250px) - Aplicaciones móviles  
- **service-cloud.jpg** (400x250px) - Cloud computing
- **service-security.jpg** (400x250px) - Ciberseguridad

### Galería de Proyectos:
- **project-1.jpg** (500x350px) - E-commerce
- **project-2.jpg** (500x350px) - App de salud
- **project-3.jpg** (500x350px) - Dashboard
- **project-4.jpg** (500x350px) - Sistema ERP
- **project-5.jpg** (500x350px) - Plataforma educativa
- **project-6.jpg** (500x350px) - App fintech

### Testimonios:
- **testimonial-1.jpg** (100x100px) - Cliente 1
- **testimonial-2.jpg** (100x100px) - Cliente 2
- **testimonial-3.jpg** (100x100px) - Cliente 3

### Video:
- **video-poster.jpg** (800x450px) - Miniatura del video

## 🎥 Videos Necesarios

En la carpeta `assets/videos/`:

- **company-video.mp4** (HD 1280x720px, máximo 10MB) - Video corporativo
- **company-video.webm** (HD 1280x720px, máximo 8MB) - Video alternativo

## 🔧 Configuración y Uso

1. **Agregar contenido multimedia**: Coloca todas las imágenes y videos en sus respectivas carpetas
2. **Personalizar contenido**: Edita el texto en `index.html` según tu empresa
3. **Modificar colores**: Cambia los colores en `styles.css` (busca las variables CSS)
4. **Configurar CDN**: Una vez tengas el contenido, configura Cloudflare CDN

## 🌐 Para Cloudflare CDN

### Archivos que generarán más carga:
- **Imágenes grandes**: hero-bg.jpg, project-*.jpg
- **Video**: company-video.mp4
- **Recursos externos**: Google Fonts, Font Awesome

### Optimizaciones recomendadas:
- Comprimir imágenes antes de subirlas (JPG 85% calidad)
- Videos en formato MP4 y WebM para compatibilidad
- Activar compresión Gzip/Brotli en Cloudflare
- Configurar cache headers para assets estáticos

## 📱 Características del Sitio

✅ **Responsive Design** - Se adapta a móviles y desktop  
✅ **Navegación suave** - Scroll animado entre secciones  
✅ **Galería interactiva** - Lightbox para proyectos  
✅ **Video player** - Reproductor personalizado  
✅ **Formulario funcional** - Contacto con validación  
✅ **Animaciones CSS** - Efectos al hacer scroll  
✅ **Lazy loading** - Carga optimizada de imágenes  
✅ **SEO friendly** - Meta tags y estructura semántica  

## 🚀 Sugerencias de Contenido

### Para generar más carga y probar tu CDN:

1. **Agrega más imágenes** de alta resolución
2. **Incluye un slider** de imágenes en el hero
3. **Añade iconos SVG** personalizados
4. **Agrega fuentes locales** en lugar de Google Fonts
5. **Incluye archivos PDF** descargables (brochures, etc.)

## 💡 Recursos para Contenido

### Imágenes gratuitas:
- **Unsplash** (unsplash.com) - Fotos profesionales
- **Pexels** (pexels.com) - Imágenes de stock
- **Pixabay** (pixabay.com) - Recursos diversos

### Videos gratuitos:
- **Pexels Videos** (pexels.com/videos)
- **Pixabay Videos** (pixabay.com/videos)
- **Videvo** (videvo.net)

### Logos e iconos:
- **Logo Maker** online gratuitos
- **Flaticon** (flaticon.com) - Iconos
- **Canva** (canva.com) - Diseño gráfico

## 🔄 Próximos Pasos

1. **Descargar/crear** todas las imágenes listadas arriba
2. **Colocar archivos** en las carpetas correspondientes
3. **Probar el sitio** abriendo `index.html` en el navegador
4. **Subir a tu servidor** y configurar el dominio
5. **Configurar Cloudflare CDN** para optimización

¡Tu landing page está lista para generar carga y probar el rendimiento de tu CDN! 🚀