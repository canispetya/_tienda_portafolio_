let productos = [];
let carrito = [];

document.addEventListener('DOMContentLoaded', async () => {
    await cargarProductos();

    document.getElementById('cart-tgl').addEventListener('click', (e) => {
        e.preventDefault();
        const sec = document.getElementById('cart-section');
        sec.classList.toggle('hidden');
    });

    document.getElementById('checkout-btn').addEventListener('click', procesarCompra);
});

/* ─── Data ──────────────────────────────────────────────── */

async function cargarProductos() {
    try {
        const res = await fetch('/productos');
        if (!res.ok) throw new Error('Error del servidor');
        productos = await res.json();
        renderProductos();
    } catch (err) {
        console.error(err);
        document.getElementById('product-list').innerHTML =
            '<p class="col-span-full text-center text-red-400 py-10">Error al cargar el catálogo.</p>';
    }
}

/* ─── Render Products ───────────────────────────────────── */

function renderProductos() {
    const list = document.getElementById('product-list');
    list.innerHTML = '';

    if (!productos.length) {
        list.innerHTML = '<p class="col-span-full text-center text-gray-500 py-10">No hay productos disponibles.</p>';
        return;
    }

    productos.forEach((prod, i) => {
        const inStock = prod.stock > 0;

        const card = document.createElement('article');
        card.className = 'glass-card rounded-2xl overflow-hidden group transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,45,123,0.15)] hover:-translate-y-1 animate-slide-up';
        card.style.animationDelay = `${i * 0.08}s`;
        card.style.animationFillMode = 'both';

        card.innerHTML = `
            <!-- Image -->
            <div class="relative product-img-wrap h-56 overflow-hidden">
                <img src="${prod.imagen}" alt="${prod.nombre}"
                     class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                ${inStock
                    ? `<span class="absolute top-3 right-3 z-10 text-[10px] font-display font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30 backdrop-blur-sm">Stock ${prod.stock}</span>`
                    : `<span class="absolute top-3 right-3 z-10 text-[10px] font-display font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 backdrop-blur-sm">Agotado</span>`
                }
            </div>

            <!-- Info -->
            <div class="p-5 flex flex-col gap-3">
                <h3 class="font-body font-semibold text-white text-lg leading-tight group-hover:text-neon-pink transition-colors duration-300">${prod.nombre}</h3>
                <p class="font-display text-2xl font-bold tracking-wider text-neon-cyan">$${prod.precio}</p>
                ${inStock
                    ? `<button onclick="agregarAlCarrito('${prod.id}')"
                         class="btn-neon w-full py-3 rounded-xl font-display text-xs tracking-[0.2em] font-bold text-white uppercase mt-auto">
                         AGREGAR AL CARRITO
                       </button>`
                    : `<button disabled
                         class="w-full py-3 rounded-xl font-display text-xs tracking-[0.2em] font-bold text-gray-600 uppercase mt-auto bg-avalon-border/30 cursor-not-allowed border border-avalon-border/50">
                         SIN STOCK
                       </button>`
                }
            </div>
        `;
        list.appendChild(card);
    });
}

/* ─── Cart ──────────────────────────────────────────────── */

function agregarAlCarrito(id) {
    const prod = productos.find(p => p.id === id);
    if (!prod) return;

    const item = carrito.find(c => c.id === id);
    if (item) {
        if (item.cantidad >= prod.stock) { showToast('Stock máximo alcanzado', 'warn'); return; }
        item.cantidad++;
    } else {
        carrito.push({ id: prod.id, nombre: prod.nombre, precio: prod.precio, cantidad: 1, stockMax: prod.stock });
    }

    showToast(`${prod.nombre} agregado al carrito`, 'success');
    renderCarrito();

    // Auto-open cart
    document.getElementById('cart-section').classList.remove('hidden');
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(c => c.id !== id);
    renderCarrito();
}

function renderCarrito() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    let total = 0, count = 0;

    if (!carrito.length) {
        container.innerHTML = '<p class="text-gray-600 text-sm py-4">Tu carrito está vacío.</p>';
    } else {
        carrito.forEach(item => {
            const sub = item.precio * item.cantidad;
            total += sub;
            count += item.cantidad;

            const row = document.createElement('div');
            row.className = 'flex items-center justify-between gap-4 py-4 border-b border-avalon-border/30 animate-fade-in';
            row.innerHTML = `
                <div class="flex-1 min-w-0">
                    <p class="font-body font-semibold text-white truncate">${item.nombre}</p>
                    <p class="text-sm text-gray-500 mt-1">$${item.precio} × ${item.cantidad}</p>
                </div>
                <p class="font-display text-lg font-bold text-neon-cyan tracking-wider shrink-0">$${sub}</p>
                <button onclick="eliminarDelCarrito('${item.id}')"
                    class="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors duration-200 text-sm">✕</button>
            `;
            container.appendChild(row);
        });
    }

    // Update badge
    const badge = document.getElementById('cart-count');
    badge.textContent = count;
    badge.classList.toggle('scale-0', count === 0);
    badge.classList.toggle('scale-100', count > 0);

    document.getElementById('cart-total').textContent = `$${total}`;
    document.getElementById('checkout-btn').disabled = carrito.length === 0;
}

/* ─── Checkout ──────────────────────────────────────────── */

async function procesarCompra() {
    if (!carrito.length) return;

    const btn = document.getElementById('checkout-btn');
    const orig = btn.textContent;
    btn.textContent = 'PROCESANDO…';
    btn.disabled = true;

    try {
        const payload = carrito.map(i => ({ id: i.id, cantidad: i.cantidad }));
        const res = await fetch('/venta', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ carrito: payload })
        });
        const data = await res.json();

        if (res.ok) {
            showToast('¡Compra exitosa! ID: ' + data.venta.id.slice(0, 8) + '…', 'success');
            carrito = [];
            renderCarrito();
            await cargarProductos();
            document.getElementById('cart-section').classList.add('hidden');
        } else {
            showToast(data.error || 'Error al procesar la venta', 'error');
        }
    } catch (err) {
        console.error(err);
        showToast('Error de conexión con el servidor', 'error');
    } finally {
        btn.textContent = orig;
        btn.disabled = carrito.length === 0;
    }
}

/* ─── Toast ─────────────────────────────────────────────── */

function showToast(msg, type = 'info') {
    const colors = {
        success: 'from-neon-cyan/20 border-neon-cyan/40 text-neon-cyan',
        warn:    'from-sunset-gold/20 border-sunset-gold/40 text-sunset-gold',
        error:   'from-neon-pink/20 border-neon-pink/40 text-neon-pink',
        info:    'from-sunset-purple/20 border-sunset-purple/40 text-white',
    };
    const cls = colors[type] || colors.info;

    const el = document.createElement('div');
    el.className = `toast pointer-events-auto px-5 py-3 rounded-xl border backdrop-blur-xl bg-gradient-to-r ${cls} font-body text-sm shadow-lg`;
    el.textContent = msg;

    const container = document.getElementById('toast-container');
    container.appendChild(el);
    setTimeout(() => el.remove(), 3200);
}
