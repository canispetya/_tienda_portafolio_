# AVALON — Premium Store (Modular Backend REST)

![AVALON Miami Neon Sunset Aesthetic](https://images.unsplash.com/photo-1514361892635-6b07e31e75f9?q=80&w=1200&auto=format&fit=crop)

**AVALON** es una sofisticada plataforma de e-commerce inspirada en el distrito Art Deco de Miami. Este proyecto demuestra la implementación de un **Backend RESTful** robusto con **Node.js** y **Express**, utilizando persistencia en el servidor mediante el sistema de archivos (**File System**) y una interfaz de usuario dinámica construida con **TailwindCSS**.

Este repositorio fue desarrollado para el **Módulo 6** del curso de Fullstack, integrando manejo de estados HTTP, lógica de inventario asíncrona y una estética visual de alto impacto (Neon Sunset).

## ✨ Características Principales

- **Arquitectura desacoplada**: Frontend estático que consume una API REST modular.
- **Persistencia JSON**: Manejo de datos (`productos.json`, `ventas.json`) mediante el módulo `fs` de Node.js.
- **Lógica de Inventario**: Validación de stock en tiempo real y actualización automática tras cada venta.
- **Controles de Carrito**: Gestión avanzada de cantidades (+/-) directamente en el carrito con sincronización de inventario.
- **Aesthetic Neon Sunset**: Diseño inspirado en el *Avalon Hotel Miami* con efectos de Glassmorphism, animaciones CSS y paleta de colores vibrantes.
- **UX Optimizada**: Auto-scroll inteligente al carrito, etiquetas de stock de alto contraste y notificaciones (toasts) personalizadas.
- **Gestión de Ventas**: Registro de transacciones con identificadores únicos generados mediante `uuid`.

## 🛠️ Stack Tecnológico

- **Servidor**: Node.js & Express
- **Persistencia**: File System (fs.promises)
- **Frontend**: HTML5, Vanilla JavaScript, TailwindCSS v3 (CDN)
- **Tipografía**: Orbitron & Space Grotesk (Google Fonts)
- **ID Generation**: UUID v4

## 📁 Estructura del Proyecto

```text
_tienda_portafolio_/
├── data/
│   ├── productos.json      # Catálogo con stock e IDs
│   └── ventas.json         # Historial de transacciones
├── public/                 # Frontend estático (AVALON)
│   ├── index.html          # Interfaz principal (TailwindCSS)
│   ├── js/
│   │   └── main.js         # Lógica de consumo API y Carrito
│   └── css/
│       └── style.css       # Estilos base adicionales
├── server.js               # API RESTful y Servidor estático
├── package.json            # Scripts y Dependencias (express, uuid)
└── README.md               # Documentación
```

## 🚀 Instalación y Ejecución

1. **Clona** el repositorio o descarga los archivos.
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm start
   ```
4. Navega a `http://localhost:3000` para vivir la experiencia AVALON.

## 🔌 Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/productos` | Obtiene lista de productos y stock |
| `POST` | `/producto` | Crea un nuevo producto (JSON payload) |
| `PUT` | `/producto` | Actualiza un producto existente |
| `DELETE` | `/producto` | Elimina un producto por ID |
| `GET` | `/ventas` | Retorna el historial de ventas |
| `POST` | `/venta` | Procesa compra y descuenta inventario |

---
*Desarrollado como Proyecto de Portafolio - Módulo 6 del programa Fullstack.*
