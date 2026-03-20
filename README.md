# MiniShop - Aplicación Web Académica

Este proyecto es una pequeña aplicación web interactiva desarrollada con **Node.js** y **Express**, diseñada para demostrar el uso de plantillas dinámicas con **Handlebars**.

La aplicación ha sido mejorada con un diseño moderno, profesional y responsive, integrando efectos de **Glastumorfismo** y una tipografía premium para una experiencia de usuario superior.

## 🚀 Tecnologías Utilizadas

- **Backend**: [Node.js](https://nodejs.org/) & [Express](https://expressjs.com/)
- **Motor de Plantillas**: [Handlebars](https://handlebarsjs.com/)
- **Estilos**: Vanilla CSS (Moderno & Responsive)
- **Tipografía**: Inter (vía Google Fonts)
- **Imágenes**: Unsplash (Dynamic URLs)

## 📁 Estructura del Proyecto

```text
_pequena_aplicacion_web_/
├── public/                 # Archivos estáticos (CSS, Imágenes)
│   ├── css/
│   │   └── style.css       # Estilos modernos de la aplicación
│   └── img/                # Imágenes locales
├── views/                  # Plantillas Handlebars
│   ├── layouts/
│   │   └── main.handlebars # Layout principal (HTML Shell)
│   ├── partials/           # Componentes reutilizables (Navbar, Footer)
│   ├── home.handlebars     # Página principal con el grid de productos
│   ├── about.handlebars    # Información sobre la tienda
│   ├── contact.handlebars  # Formulario de contacto
│   └── success.handlebars  # Mensaje de confirmación
├── app.js                  # Lógica del servidor y rutas
├── package.json            # Dependencias y scripts
└── README.md               # Documentación del proyecto
```

## 🛠️ Instalación y Ejecución

1. **Clonar o descargar** el repositorio.
2. Abre una terminal en la carpeta raíz del proyecto.
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Inicia el servidor:
   ```bash
   node app.js
   ```
5. Abre tu navegador y visita: `http://localhost:3000`

## ✨ Características Principales

- **Dashboard de Productos**: Los productos se muestran en un grid dinámico con tarjetas estilizadas.
- **Badge de Disponibilidad**: Indica visualmente si un producto está en stock o agotado.
- **Navegación Intuitiva**: Menú superior fijo con efecto Blur (Glassmorphism).
- **Formulario de Contacto**: Formulario funcional que procesa datos vía POST y muestra una respuesta personalizada.
- **Manejo de Errores**: Página personalizada para errores 404 (rutas no encontradas).
- **Filtros Personalizados**: Uso de Helpers de Handlebars para transformaciones de texto (Mayúsculas).

---
*Este proyecto fue desarrollado como parte de una tarea académica para el módulo de Fullstack.*
