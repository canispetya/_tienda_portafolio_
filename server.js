const express = require('express');
const path = require('path');
const { promises: fs } = require('fs');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, 'data');
const FILE_PROD = path.join(DATA_DIR, 'productos.json');
const FILE_VENT = path.join(DATA_DIR, 'ventas.json');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helpers
const leerJson = async (file) => JSON.parse(await fs.readFile(file, 'utf-8'));
const escribirJson = async (file, data) => fs.writeFile(file, JSON.stringify(data, null, 2), 'utf-8');

// Rutas de productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await leerJson(FILE_PROD);
        res.status(200).json(productos);
    } catch (error) {
        res.status(500).json({ error: 'Error al leer productos' });
    }
});

app.post('/producto', async (req, res) => {
    try {
        const { nombre, precio, stock, imagen } = req.body;
        if (!nombre || precio == null || stock == null) {
            return res.status(400).json({ error: 'Faltan datos requeridos (nombre, precio, stock)' });
        }
        
        const productos = await leerJson(FILE_PROD);
        const nuevo = { 
            id: uuidv4(), 
            nombre, 
            precio: Number(precio), 
            stock: Number(stock),
            imagen: imagen || 'https://via.placeholder.com/600x400?text=Sin+Imagen'
        };
        
        productos.push(nuevo);
        await escribirJson(FILE_PROD, productos);
        
        res.status(201).json(nuevo);
    } catch (error) {
        res.status(500).json({ error: 'Error al crear producto' });
    }
});

app.put('/producto', async (req, res) => {
    try {
        const { id, nombre, precio, stock, imagen } = req.body;
        if (!id) return res.status(400).json({ error: 'Se requiere el ID del producto a actualizar' });

        const productos = await leerJson(FILE_PROD);
        const index = productos.findIndex(p => p.id === id);
        
        if (index === -1) return res.status(404).json({ error: 'Producto no encontrado' });

        if (nombre) productos[index].nombre = nombre;
        if (precio != null) productos[index].precio = Number(precio);
        if (stock != null) productos[index].stock = Number(stock);
        if (imagen) productos[index].imagen = imagen;

        await escribirJson(FILE_PROD, productos);
        res.status(200).json(productos[index]);
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar producto' });
    }
});

app.delete('/producto', async (req, res) => {
    try {
        const { id } = req.body; // El cliente debe enviar {"id": "..."}
        if (!id) return res.status(400).json({ error: 'Se requiere el ID del producto a eliminar' });

        let productos = await leerJson(FILE_PROD);
        const existe = productos.find(p => p.id === id);
        
        if (!existe) return res.status(404).json({ error: 'Producto no encontrado' });

        productos = productos.filter(p => p.id !== id);
        await escribirJson(FILE_PROD, productos);
        
        res.status(200).json({ mensaje: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar producto' });
    }
});

// Rutas de ventas
app.get('/ventas', async (req, res) => {
    try {
        const ventas = await leerJson(FILE_VENT);
        res.status(200).json(ventas);
    } catch (error) {
        res.status(500).json({ error: 'Error al leer ventas' });
    }
});

app.post('/venta', async (req, res) => {
    try {
        const { carrito } = req.body; // Esperamos { carrito: [{id, cantidad}, ...] }
        if (!carrito || !Array.isArray(carrito) || carrito.length === 0) {
            return res.status(400).json({ error: 'El carrito no puede estar vacío' });
        }

        const productos = await leerJson(FILE_PROD);
        
        // Verificamos stock de todos los productos del carrito antes de procesar
        for (const item of carrito) {
            const prod = productos.find(p => p.id === item.id);
            if (!prod) return res.status(404).json({ error: `Producto con ID ${item.id} no encontrado` });
            if (prod.stock < item.cantidad) {
                return res.status(409).json({ error: `Stock insuficiente para el producto: ${prod.nombre}` });
            }
        }

        let montoTotal = 0;
        const detalleVenta = [];

        // Descontar stock y calcular monto
        for (const item of carrito) {
            const index = productos.findIndex(p => p.id === item.id);
            productos[index].stock -= item.cantidad;
            montoTotal += (productos[index].precio * item.cantidad);
            
            detalleVenta.push({
                id: item.id,
                nombre: productos[index].nombre,
                precio: productos[index].precio,
                cantidad: item.cantidad
            });
        }

        // Guardar cambios en productos
        await escribirJson(FILE_PROD, productos);

        // Registrar venta
        const ventas = await leerJson(FILE_VENT);
        const nuevaVenta = {
            id: uuidv4(),
            fecha: new Date().toISOString(),
            detalle: detalleVenta,
            total: montoTotal
        };
        
        ventas.push(nuevaVenta);
        await escribirJson(FILE_VENT, ventas);

        res.status(201).json({ mensaje: 'Venta registrada exitosamente', venta: nuevaVenta });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al procesar la venta' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API en http://localhost:${PORT}`));
