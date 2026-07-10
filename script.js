// --- BASE DE DATOS INICIAL ---
const defaultCategories = ["Lomitos", "Combos", "Bebidas", "Al Plato"];

const initialProducts = [
    {
        id: 1,
        name: "Lomito Clásico",
        price: 28000,
        oldPrice: 0,
        desc: "Pan artesanal, lomo vacuno, lechuga, tomate y nuestra mayonesa casera.",
        img: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=800&q=80",
        categories: ["Lomitos"],
        promo: false,
        adult: false
    },
    {
        id: 2,
        name: "Lomito Completo",
        price: 35000,
        oldPrice: 0,
        desc: "Jamón, queso, huevo frito, verduras frescas y lomo seleccionado.",
        img: "https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=800&q=80",
        categories: ["Lomitos"],
        promo: false,
        adult: false
    },
    {
        id: 3,
        name: "Lomito Árabe Especial",
        price: 32000,
        oldPrice: 40000,
        desc: "Pan árabe, lomo, doble queso y salsa especial de la casa.",
        img: "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80",
        categories: ["Lomitos"],
        promo: true,
        adult: false
    },
    {
        id: 4,
        name: "Combo Rey Doble",
        price: 65000,
        oldPrice: 85000,
        desc: "2 Lomitos completos + Papas Fritas + Gaseosa 1.5L",
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        categories: ["Combos", "Lomitos"],
        promo: true,
        adult: false
    },
    {
        id: 5,
        name: "Cerveza Pilsen 1L",
        price: 18000,
        oldPrice: 0,
        desc: "Cerveza nacional bien fría.",
        img: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=80",
        categories: ["Bebidas"],
        promo: false,
        adult: true
    },
    {
        id: 6,
        name: "Lomito al Plato Power",
        price: 45000,
        oldPrice: 0,
        desc: "Lomo, 2 huevos, ensalada completa, arroz y papas fritas.",
        img: "https://images.unsplash.com/photo-1547453434-ac026f43709b?auto=format&fit=crop&w=800&q=80",
        categories: ["Al Plato"],
        promo: false,
        adult: false
    },
    {
        id: 7,
        name: "Gaseosa Coca-Cola 500ml",
        price: 8000,
        oldPrice: 0,
        desc: "Sabor original.",
        img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
        categories: ["Bebidas"],
        promo: false,
        adult: false
    },
    {
        id: 8,
        name: "Promo Amigos",
        price: 90000,
        oldPrice: 120000,
        desc: "4 Lomitos clásicos + Porción gigante de Papas.",
        img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80",
        categories: ["Combos"],
        promo: true,
        adult: false
    }
];

// --- TOAST SYSTEM ---
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-notification toast-' + type;
    const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };
    toast.innerHTML = '<span class="toast-icon">' + (icons[type] || '') + '</span><span class="toast-msg">' + message + '</span>';
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// --- CONFIRM MODAL ---
let confirmResolve = null;
const confirmModal = document.getElementById('confirm-modal');
const confirmMsg = document.getElementById('confirm-msg');
const confirmOk = document.getElementById('confirm-ok');
const confirmCancel = document.getElementById('confirm-cancel');

function showConfirm(message) {
    return new Promise(resolve => {
        confirmResolve = resolve;
        confirmMsg.textContent = message;
        confirmModal.style.display = 'flex';
        requestAnimationFrame(() => confirmModal.classList.add('show'));
    });
}

if (confirmOk) {
    confirmOk.addEventListener('click', () => {
        confirmModal.classList.remove('show');
        setTimeout(() => { confirmModal.style.display = 'none'; if (confirmResolve) confirmResolve(true); }, 300);
    });
}
if (confirmCancel) {
    confirmCancel.addEventListener('click', () => {
        confirmModal.classList.remove('show');
        setTimeout(() => { confirmModal.style.display = 'none'; if (confirmResolve) confirmResolve(false); }, 300);
    });
}
if (confirmModal) {
    confirmModal.addEventListener('click', (e) => {
        if (e.target === confirmModal) {
            confirmModal.classList.remove('show');
            setTimeout(() => { confirmModal.style.display = 'none'; if (confirmResolve) confirmResolve(false); }, 300);
        }
    });
}

// --- IMAGE UPLOAD HANDLER ---
let uploadedImageData = null;
const fileInput = document.getElementById('p-img-file');
const previewContainer = document.getElementById('image-preview-container');
const previewImg = document.getElementById('image-preview');
const urlInput = document.getElementById('p-img');

if (fileInput) {
    fileInput.addEventListener('change', function() {
        const file = this.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(e) {
            uploadedImageData = e.target.result;
            previewImg.src = uploadedImageData;
            previewContainer.style.display = 'block';
        };
        reader.readAsDataURL(file);
    });
}

if (urlInput) {
    urlInput.addEventListener('input', function() {
        if (this.value) {
            uploadedImageData = null;
            if (fileInput) fileInput.value = '';
        }
    });
}

function getImageSrc() {
    if (uploadedImageData) return uploadedImageData;
    return document.getElementById('p-img').value;
}

function setImagePreview(src) {
    if (src && !src.startsWith('data:') && !src.startsWith('http')) return;
    previewImg.src = src;
    previewContainer.style.display = src ? 'block' : 'none';
}

// --- FUNCIONES GLOBALES ---
window.unlockAdultProduct = function(id) {
    const overlay = document.getElementById('overlay-' + id);
    if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
    }
};

window.deleteProduct = async function(id) {
    const confirmed = await showConfirm("¿Borrar este producto del menú?");
    if (!confirmed) return;
    let products = getProducts().filter(p => p.id !== id);
    localStorage.setItem('lomiteria_products', JSON.stringify(products));
    refreshAll();
    showToast('Producto eliminado', 'error');
};

window.startEdit = function(id) {
    const p = getProducts().find(prod => prod.id === id);
    if (!p) return;
    editMode = true; currentEditId = id;
    document.getElementById('p-name').value = p.name;
    document.getElementById('p-desc').value = p.desc;
    document.getElementById('p-img').value = '';
    if (fileInput) fileInput.value = '';
    uploadedImageData = null;
    setImagePreview(p.img);
    urlInput.value = p.img;
    document.getElementById('p-promo').checked = p.promo;
    document.getElementById('p-adult').checked = p.adult || false;
    togglePriceFields(p.promo);
    if (p.promo) {
        document.getElementById('p-old-price').value = p.oldPrice;
        document.getElementById('p-promo-price').value = p.price;
    } else {
        document.getElementById('p-price').value = p.price;
    }
    document.querySelectorAll('.cat-checkbox').forEach(cb => cb.checked = p.categories.includes(cb.value));
    const btn = document.querySelector('#addProductForm button');
    if(btn) { btn.innerText = "ACTUALIZAR"; btn.classList.replace('btn-warning', 'btn-success'); }
    window.scrollTo(0, 0);
};

// --- LÓGICA DE DATOS ---
function getProducts() {
    let products = localStorage.getItem('lomiteria_products');
    if (!products) {
        localStorage.setItem('lomiteria_products', JSON.stringify(initialProducts));
        return initialProducts;
    }
    return JSON.parse(products);
}

function getCategories() {
    let cats = localStorage.getItem('lomiteria_categories');
    if (!cats) {
        localStorage.setItem('lomiteria_categories', JSON.stringify(defaultCategories));
        return defaultCategories;
    }
    return JSON.parse(cats);
}

// --- CATEGORIAS (Admin) ---
function renderCategoryList() {
    const container = document.getElementById('categories-list');
    if (!container) return;
    const cats = getCategories();
    container.innerHTML = cats.map(c =>
        `<span class="badge bg-dark d-inline-flex align-items-center gap-1 px-2 py-1" style="font-size:0.7rem;">
            ${c}
            <span onclick="deleteCategory('${c}')" style="cursor:pointer;opacity:0.6;hover:opacity:1;">✕</span>
        </span>`
    ).join('');
}

window.deleteCategory = async function(name) {
    const confirmed = await showConfirm('¿Eliminar la categoría "' + name + '"? También se quitará de los productos que la contengan.');
    if (!confirmed) return;
    let cats = getCategories().filter(c => c !== name);
    localStorage.setItem('lomiteria_categories', JSON.stringify(cats));
    let products = getProducts();
    products.forEach(p => { p.categories = p.categories.filter(c => c !== name); });
    localStorage.setItem('lomiteria_products', JSON.stringify(products));
    renderCategoryList();
    renderCategoryInputs();
    renderMenuFilters();
    refreshAll();
    showToast('Categoría "' + name + '" eliminada', 'error');
};

function createNewCategory() {
    const input = document.getElementById('new-cat-name');
    const newCat = input.value.trim();
    if (newCat) {
        let cats = getCategories();
        if (!cats.includes(newCat)) {
            cats.push(newCat);
            localStorage.setItem('lomiteria_categories', JSON.stringify(cats));
            input.value = '';
            renderCategoryList();
            renderCategoryInputs();
            renderMenuFilters();
            showToast('Categoría "' + newCat + '" creada', 'success');
        } else {
            showToast('Esa categoría ya existe', 'warning');
        }
    }
}

// --- RENDERIZADO ---
function formatGs(value) {
    return (value || 0).toLocaleString('es-PY') + " Gs.";
}

let currentCategory = 'Todos';

function refreshAll() {
    renderMenu();
    renderAdminProducts();
    renderPromoHome();
}

function renderMenu() {
    const container = document.getElementById('menu-grid-container');
    if (!container) return;
    const products = getProducts();

    const searchTerm = (document.getElementById('search-input')?.value || '').toLowerCase().trim();
    const priceBtn = document.querySelector('.price-btn-filter.active');
    const priceRange = priceBtn ? priceBtn.innerText : 'Todos los precios';

    let filtered = products;

    if (currentCategory !== 'Todos') {
        filtered = filtered.filter(p => p.categories && p.categories.includes(currentCategory));
    }

    if (searchTerm) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm));
    }

    if (priceRange !== 'Todos los precios') {
        filtered = filtered.filter(p => {
            if (priceRange === 'Menos de $20.000') return p.price < 20000;
            if (priceRange === '$20.000 - $40.000') return p.price >= 20000 && p.price <= 40000;
            if (priceRange === '$40.000 - $60.000') return p.price >= 40000 && p.price <= 60000;
            if (priceRange === 'Más de $60.000') return p.price > 60000;
            return true;
        });
    }

    let html = '';
    filtered.forEach(p => {
        const isPromo = p.promo === true;
        const isAdult = p.adult === true;
        html += `
            <div class="col-sm-6 col-lg-4 col-xl-3">
                <article class="card h-100 border-0 shadow-sm menu-card position-relative ${isPromo ? 'border border-danger' : ''}">
                    ${isAdult ? `<div id="overlay-${p.id}" onclick="unlockAdultProduct(${p.id})" class="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center bg-dark text-white rounded-3 z-3 px-3 text-center" style="--bs-bg-opacity: 0.98; cursor: pointer; transition: opacity 0.3s ease;"><span style="font-size: 2.5rem;">🔞</span><p class="fw-bold mb-1">Contenido Adulto</p><small class="text-white-50">(Click para ver)</small></div>` : ''}
                    ${isPromo ? '<span class="badge bg-danger position-absolute top-0 end-0 m-2 p-2 shadow-sm z-2">OFERTA 🔥</span>' : ''}
                    <img src="${p.img}" class="card-img-top" alt="${p.name}">
                    <div class="card-body d-flex flex-column">
                        <h3 class="card-title h6 fw-bold text-truncate">${p.name}</h3>
                        <p class="card-text text-muted flex-grow-1" style="font-size: 0.75rem;">${p.desc}</p>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <div>
                                ${isPromo ? `<small class="text-muted text-decoration-line-through d-block" style="font-size:0.65rem">${formatGs(p.oldPrice)}</small>` : ''}
                                <span class="fw-bold ${isPromo ? 'text-danger' : ''}" style="font-size: 0.9rem;">${formatGs(p.price)}</span>
                            </div>
                            <a href="https://wa.me/595981123456?text=Pedir: ${p.name}" target="_blank" class="btn btn-warning rounded-circle fw-bold d-flex align-items-center justify-content-center p-0" style="width:30px; height:30px; text-decoration:none;">+</a>
                        </div>
                    </div>
                </article>
            </div>`;
    });
    container.innerHTML = html || '<div class="empty-state"><div class="empty-icon">🍽️</div><p>No hay productos con esos filtros</p></div>';
}

function renderAdminProducts() {
    const tableBody = document.getElementById('admin-product-list');
    if (!tableBody) return;
    let html = '';
    getProducts().forEach(p => {
        const cats = p.categories.map(c => `<span class="badge bg-secondary me-1" style="font-size: 0.5rem;">${c}</span>`).join('');
        html += `
            <tr>
                <td><img src="${p.img}" width="35" height="35" class="rounded object-fit-cover"></td>
                <td><small class="fw-bold">${p.name}</small></td>
                <td><small>${p.promo ? `<span class="text-danger">${formatGs(p.price)}</span>` : formatGs(p.price)}</small></td>
                <td>${p.adult ? '🔞' : ''}<br>${cats}</td>
                <td>
                    <button onclick="startEdit(${p.id})" class="btn btn-info btn-sm text-white p-1 px-2">E</button>
                    <button onclick="deleteProduct(${p.id})" class="btn btn-danger btn-sm p-1 px-2">X</button>
                </td>
            </tr>`;
    });
    tableBody.innerHTML = html;
}

function renderPromoHome() {
    const container = document.getElementById('featured-promo-container');
    if (!container) return;
    const promos = getProducts().filter(p => p.promo && !p.adult);
    if (promos.length === 0) { container.innerHTML = '<div class="empty-state w-100"><div class="empty-icon">🔥</div><p>Nuevas ofertas muy pronto...</p></div>'; return; }
    let html = '';
    promos.forEach(p => {
        html += `
            <div class="promo-item">
                <article class="card h-100 border-0 shadow-sm border border-danger">
                    <img src="${p.img}" class="card-img-top" style="height:140px; object-fit:cover;">
                    <div class="card-body p-2 text-center">
                        <h6 class="fw-bold text-truncate mb-1">${p.name}</h6>
                        <small class="text-muted text-decoration-line-through d-block" style="font-size:0.7rem">${formatGs(p.oldPrice)}</small>
                        <span class="text-danger fw-bold" style="font-size:1rem">${formatGs(p.price)}</span>
                    </div>
                </article>
            </div>`;
    });
    container.innerHTML = html;
}

function renderCategoryInputs() {
    const container = document.getElementById('categories-checkbox-list');
    if (!container) return;
    let html = '';
    getCategories().forEach(cat => {
        const id = `cat-${cat.toLowerCase().replace(/\s/g, '-')}`;
        html += `<input type="checkbox" class="btn-check cat-checkbox" id="${id}" value="${cat}" autocomplete="off"><label class="btn btn-outline-dark text-start" for="${id}">${cat}</label>`;
    });
    container.innerHTML = html;
}

function renderMenuFilters() {
    const container = document.getElementById('category-filters');
    if (!container) return;
    let html = `<button class="btn btn-dark rounded-pill px-4 fw-semibold cat-btn-filter active">Todos</button>`;
    getCategories().forEach(cat => {
        const active = currentCategory === cat ? 'btn-dark active' : 'btn-outline-dark';
        html += `<button class="btn ${active} rounded-pill px-4 fw-semibold cat-btn-filter">${cat}</button>`;
    });
    container.innerHTML = html;
    document.querySelectorAll('.cat-btn-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.cat-btn-filter').forEach(b => { b.classList.remove('active', 'btn-dark'); b.classList.add('btn-outline-dark'); });
            btn.classList.add('active', 'btn-dark'); btn.classList.remove('btn-outline-dark');
            currentCategory = btn.innerText;
            renderMenu();
        });
    });
}

function togglePriceFields(isPromo) {
    const n = document.getElementById('normal-price-group');
    const p = document.getElementById('promo-prices-group');
    if(n && p) { n.style.display = isPromo ? 'none' : 'block'; p.style.display = isPromo ? 'block' : 'none'; }
}

// --- LOGIN ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (document.getElementById('username').value === 'admin' && document.getElementById('password').value === 'rey123') window.location.href = 'admin.html';
        else showToast('Usuario o contraseña incorrectos', 'error');
    });
}

// --- FORMULARIO ADMIN ---
let editMode = false, currentEditId = null;
const addProductForm = document.getElementById('addProductForm');
if (addProductForm) {
    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const selectedCats = Array.from(document.querySelectorAll('.cat-checkbox:checked')).map(cb => cb.value);
        if(selectedCats.length === 0) { showToast("Elegí al menos una categoría", 'warning'); return; }
        const imgSrc = getImageSrc();
        if (!imgSrc) { showToast("Agregá una imagen (archivo o URL)", 'warning'); return; }
        const isPromo = document.getElementById('p-promo').checked;
        const productData = {
            id: editMode ? currentEditId : Date.now(),
            name: document.getElementById('p-name').value,
            price: parseInt(isPromo ? document.getElementById('p-promo-price').value : document.getElementById('p-price').value),
            oldPrice: isPromo ? parseInt(document.getElementById('p-old-price').value) : 0,
            desc: document.getElementById('p-desc').value,
            img: imgSrc,
            categories: selectedCats,
            promo: isPromo,
            adult: document.getElementById('p-adult').checked
        };
        const prods = getProducts();
        const wasEdit = editMode;
        if(editMode) { const i = prods.findIndex(x => x.id === currentEditId); prods[i] = productData; }
        else prods.push(productData);
        localStorage.setItem('lomiteria_products', JSON.stringify(prods));
        addProductForm.reset(); togglePriceFields(false);
        previewContainer.style.display = 'none';
        uploadedImageData = null;
        if(wasEdit) { editMode = false; const btn = document.querySelector('#addProductForm button'); btn.innerText = "GUARDAR"; btn.classList.replace('btn-success', 'btn-warning'); }
        refreshAll();
        showToast(wasEdit ? 'Producto actualizado' : 'Producto guardado', 'success');
    });
}

// --- INICIO ---
document.addEventListener('DOMContentLoaded', () => {
    renderCategoryInputs(); renderMenuFilters(); refreshAll(); renderCategoryList();

    const psw = document.getElementById('p-promo');
    if(psw) psw.addEventListener('change', (e) => togglePriceFields(e.target.checked));
    if(document.getElementById('year')) document.getElementById('year').textContent = new Date().getFullYear();

    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        let searchTimer;
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimer);
            searchTimer = setTimeout(() => renderMenu(), 250);
        });
    }

    // Price filters
    document.querySelectorAll('.price-btn-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.price-btn-filter').forEach(b => { b.classList.remove('active', 'btn-dark'); b.classList.add('btn-outline-dark'); });
            btn.classList.add('active', 'btn-dark'); btn.classList.remove('btn-outline-dark');
            renderMenu();
        });
    });
});
