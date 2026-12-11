// ===============================
// SAVORE - FOOD ORDERING WEBSITE
// ===============================

const defaultProducts = [
    {
        id: 1,
        name: "Classic Beef Burger",
        category: "Burger",
        price: 35000,
        description: "Burger daging sapi juicy dengan sayuran segar dan saus spesial.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 2,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 55000,
        description: "Pizza dengan keju mozzarella melimpah dan topping pilihan.",
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600"
    },
    {
        id: 3,
        name: "Chicken Steak",
        category: "Main Course",
        price: 42000,
        description: "Steak ayam lembut dengan saus barbeque dan kentang.",
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600"
    },
    {
        id: 4,
        name: "Creamy Pasta",
        category: "Pasta",
        price: 38000,
        description: "Pasta creamy dengan saus keju yang gurih dan lembut.",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
        id: 5,
        name: "Fresh Orange Juice",
        category: "Drink",
        price: 18000,
        description: "Jus jeruk segar tanpa tambahan pemanis berlebihan.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
    },
    {
        id: 6,
        name: "Chocolate Dessert",
        category: "Dessert",
        price: 25000,
        description: "Dessert cokelat manis dengan tekstur lembut.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    }
];

const demoUsers = [
    {
        name: "Administrator",
        email: "admin@savore.com",
        password: "admin123",
        role: "admin"
    },
    {
        name: "Pelanggan SAVORE",
        email: "user@savore.com",
        password: "user123",
        role: "user"
    }
];

let products = JSON.parse(localStorage.getItem("savore_products")) || defaultProducts;
let users = JSON.parse(localStorage.getItem("savore_users")) || demoUsers;
let orders = JSON.parse(localStorage.getItem("savore_orders")) || [];
let cart = JSON.parse(localStorage.getItem("savore_cart")) || [];

let currentUser = JSON.parse(sessionStorage.getItem("savore_current_user")) || null;
let currentPage = "";
let activeCategory = "Semua";
let selectedProductImage = "";


function saveData() {
    localStorage.setItem("savore_products", JSON.stringify(products));
    localStorage.setItem("savore_users", JSON.stringify(users));
    localStorage.setItem("savore_orders", JSON.stringify(orders));
    localStorage.setItem("savore_cart", JSON.stringify(cart));
}

function rupiah(number) {
    return "Rp " + Number(number).toLocaleString("id-ID");
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ===============================
// LOGIN & REGISTER
// ===============================

function showLogin() {
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("registerForm").classList.add("hidden");
}

function showRegister() {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");
}

function login() {
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const role = document.getElementById("loginRole").value;

    const account = users.find(user =>
        user.email.toLowerCase() === email &&
        user.password === password &&
        user.role === role
    );

    if (!account) {
        alert("Email, password, atau jenis akun tidak sesuai!");
        return;
    }

    currentUser = account;
    sessionStorage.setItem("savore_current_user", JSON.stringify(currentUser));

    openApplication();
}

function register() {
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;

    if (!name || !email || !password) {
        alert("Semua kolom harus diisi!");
        return;
    }

    if (password.length < 6) {
        alert("Password minimal 6 karakter!");
        return;
    }

    if (users.some(user => user.email.toLowerCase() === email)) {
        alert("Email sudah terdaftar!");
        return;
    }

    const newUser = {
        name,
        email,
        password,
        role: "user"
    };

    users.push(newUser);
    saveData();

    showToast("Pendaftaran berhasil! Silakan masuk.");
    showLogin();

    document.getElementById("loginEmail").value = email;
}

function logout() {
    currentUser = null;
    sessionStorage.removeItem("savore_current_user");
    document.getElementById("appPage").classList.add("hidden");
    document.getElementById("authPage").classList.remove("hidden");
    showLogin();
}

// ===============================
// OPEN APPLICATION
// ===============================

function openApplication() {
    if (!currentUser) return;

    document.getElementById("authPage").classList.add("hidden");
    document.getElementById("appPage").classList.remove("hidden");

    document.getElementById("sideName").textContent = currentUser.name;
    document.getElementById("sideRole").textContent =
        currentUser.role === "admin" ? "Administrator" : "Pelanggan";

    document.getElementById("sideAvatar").textContent =
        currentUser.name.charAt(0).toUpperCase();

    document.getElementById("topAvatar").textContent =
        currentUser.name.charAt(0).toUpperCase();

    document.getElementById("pageGreeting").textContent =
        "Halo, " + currentUser.name + "!";

    document.getElementById("todayDate").textContent =
        new Date().toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    buildNavigation();

    if (currentUser.role === "admin") {
        navigate("dashboard");
    } else {
        navigate("home");
    }
}

// ===============================
// NAVIGATION
// ===============================

function buildNavigation() {
    const nav = document.getElementById("navigation");

    let menus = currentUser.role === "admin"
        ? [
            ["dashboard", "▦  Dashboard"],
            ["products", "🍔  Kelola Produk"],
            ["categories", "▤  Kategori"],
            ["orders", "📦  Pesanan"],
            ["customers", "👥  Pelanggan"],
            ["reports", "📊  Laporan"]
        ]
        : [
            ["home", "⌂  Beranda"],
            ["menu", "🍽  Menu Makanan"],
            ["cart", "🛒  Keranjang"],
            ["history", "📦  Pesanan Saya"],
            ["profile", "♙  Profil Saya"]
        ];

    nav.innerHTML = menus.map(item => `
        <button class="nav-link" data-page="${item[0]}"
            onclick="navigate('${item[0]}')">${item[1]}</button>
    `).join("");
}

function navigate(page) {
    currentPage = page;

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });

    const titles = {
        dashboard: "Dashboard Admin",
        products: "Kelola Produk",
        categories: "Kategori Produk",
        orders: "Kelola Pesanan",
        customers: "Data Pelanggan",
        reports: "Laporan Penjualan",
        home: "Beranda",
        menu: "Menu Makanan",
        cart: "Keranjang Saya",
        history: "Pesanan Saya",
        profile: "Profil Saya"
    };

    document.getElementById("pageTitle").textContent = titles[page] || page;

    const pages = {
        dashboard: renderDashboard,
        products: renderProducts,
        categories: renderCategories,
        orders: renderOrders,
        customers: renderCustomers,
        reports: renderReports,
        home: renderHome,
        menu: renderMenu,
        cart: renderCart,
        history: renderHistory,
        profile: renderProfile
    };

    if (pages[page]) pages[page]();
}

// ===============================
// ADMIN DASHBOARD
// ===============================

function renderDashboard() {
    const totalSales = orders
        .filter(order => order.status !== "Dibatalkan")
        .reduce((sum, order) => sum + order.total, 0);

    const totalCustomers = users.filter(user => user.role === "user").length;
    const pending = orders.filter(order => order.status === "Menunggu Konfirmasi").length;

    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Ringkasan Bisnis</h3>
            <p>Selamat bekerja! Berikut informasi aktivitas SAVORE.</p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon">💰</div>
                <small>Total Penjualan</small>
                <h3>${rupiah(totalSales)}</h3>
            </div>
            <div class="stat-card">
                <div class="stat-icon">📦</div>
                <small>Total Pesanan</small>
                <h3>${orders.length}</h3>
            </div>
            <div class="stat-card">
                <div class="stat-icon">👥</div>
                <small>Total Pelanggan</small>
                <h3>${totalCustomers}</h3>
            </div>
            <div class="stat-card">
                <div class="stat-icon">⏳</div>
                <small>Menunggu Konfirmasi</small>
                <h3>${pending}</h3>
            </div>
        </div>

        <div class="panel">
            <div class="panel-heading">
                <h3>Pesanan Terbaru</h3>
                <button class="action-btn" onclick="navigate('orders')">Lihat Semua</button>
            </div>
            ${orderTable(orders.slice().reverse().slice(0, 5), true)}
        </div>

        <div class="panel">
            <div class="panel-heading">
                <h3>Produk Tersedia</h3>
                <button class="primary-btn" onclick="openProductForm()">+ Tambah Produk</button>
            </div>
            <p style="font-size:12px;color:#888">Saat ini terdapat ${products.length} produk di katalog SAVORE.</p>
        </div>
    `;
}

// ===============================
// ADMIN PRODUCT CRUD
// ===============================

function renderProducts() {
    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Manajemen Produk</h3>
            <p>Tambah, ubah, dan hapus produk makanan SAVORE.</p>
        </div>

        <div class="panel">
            <div class="panel-heading">
                <h3>Daftar Produk (${products.length})</h3>
                <button class="primary-btn" onclick="openProductForm()">+ Tambah Produk</button>
            </div>

            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Produk</th>
                            <th>Kategori</th>
                            <th>Harga</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${products.map(product => `
                            <tr>
                                <td>
                                    <div class="product-cell">
                                        <img src="${safe(product.image)}" alt="">
                                        <b>${safe(product.name)}</b>
                                    </div>
                                </td>
                                <td>${safe(product.category)}</td>
                                <td>${rupiah(product.price)}</td>
                                <td>
                                    <button class="action-btn" onclick="openProductForm(${product.id})">Edit</button>
                                    <button class="action-btn danger" onclick="deleteProduct(${product.id})">Hapus</button>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}


function openProductForm(id = null) {
    const product = products.find(item => item.id === id);

    // Pertahankan gambar lama ketika mengedit produk
    selectedProductImage = product ? product.image : "";

    document.getElementById("modalBody").innerHTML = `
        <h3>${product ? "Edit Produk" : "Tambah Produk Baru"}</h3>

        <div class="form-group">
            <label>Nama Produk</label>
            <input id="productName"
                value="${product ? safe(product.name) : ""}"
                placeholder="Nama makanan">
        </div>

        <div class="form-group">
            <label>Kategori</label>
            <select id="productCategory">
                ${["Burger", "Pizza", "Main Course", "Pasta", "Drink", "Dessert"].map(category => `
                    <option value="${category}"
                    ${product && product.category === category ? "selected" : ""}>
                        ${category}
                    </option>
                `).join("")}
            </select>
        </div>

        <div class="form-group">
            <label>Harga</label>
            <input type="number" id="productPrice"
                min="1"
                value="${product ? product.price : ""}"
                placeholder="Contoh: 35000">
        </div>

        <div class="form-group">
            <label>Deskripsi</label>
            <textarea id="productDescription" rows="3"
                placeholder="Deskripsi makanan">${product ? safe(product.description) : ""}</textarea>
        </div>

        <div class="form-group">
            <label>Foto Produk</label>
            <input type="file" id="productImageFile" accept="image/*">

            <small style="color:#888;display:block;margin-top:7px">
                Pilih gambar dari komputer atau laptop kamu.
            </small>

            <div style="margin-top:15px">
                <img id="productImagePreview"
                    src="${safe(selectedProductImage)}"
                    alt="Preview Produk"
                    style="width:100%;max-width:220px;height:150px;
                    object-fit:cover;border-radius:12px;
                    display:${selectedProductImage ? "block" : "none"}">
            </div>
        </div>

        <button class="primary-btn" onclick="saveProduct(${id || "null"})">
            Simpan Produk
        </button>
    `;

    // Preview gambar sebelum disimpan
    document.getElementById("productImageFile").addEventListener("change", async function() {
        const file = this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("File harus berupa gambar!");
            this.value = "";
            return;
        }

        try {
            selectedProductImage = await compressProductImage(file);

            const preview = document.getElementById("productImagePreview");
            preview.src = selectedProductImage;
            preview.style.display = "block";

        } catch (error) {
            alert("Gambar gagal dibaca. Silakan pilih gambar lain.");
            this.value = "";
        }
    });

    openModal();
}



function saveProduct(id) {
    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("productCategory").value;
    const price = Number(document.getElementById("productPrice").value);
    const description = document.getElementById("productDescription").value.trim();

    const image = selectedProductImage;

    if (!name || !price || price <= 0 || !description || !image) {
        alert("Lengkapi semua data produk dan pilih gambar!");
        return;
    }

    if (id) {
        const index = products.findIndex(product => product.id === id);

        if (index === -1) return;

        products[index] = {
            ...products[index],
            name,
            category,
            price,
            description,
            image
        };

        showToast("Produk berhasil diperbarui!");

    } else {
        products.push({
            id: Date.now(),
            name,
            category,
            price,
            description,
            image
        });

        showToast("Produk berhasil ditambahkan!");
    }

    try {
        saveData();
    } catch (error) {
        alert("Penyimpanan penuh! Coba gunakan gambar yang lebih kecil.");
        return;
    }

    selectedProductImage = "";
    closeModal();
    renderProducts();
}


function deleteProduct(id) {
    if (!confirm("Yakin ingin menghapus produk ini?")) return;

    products = products.filter(product => product.id !== id);
    saveData();
    renderProducts();
    showToast("Produk berhasil dihapus!");
}

// ===============================
// ADMIN CATEGORY
// ===============================

function renderCategories() {
    const categories = [...new Set(products.map(product => product.category))];

    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Kategori Produk</h3>
            <p>Kelompok kategori yang digunakan pada menu makanan.</p>
        </div>

        <div class="panel">
            <div class="panel-heading">
                <h3>Daftar Kategori</h3>
            </div>

            ${categories.map(category => `
                <div class="cart-item">
                    <div class="stat-icon">🍽</div>
                    <div class="cart-item-info">
                        <b>${safe(category)}</b>
                        <small>${products.filter(product => product.category === category).length} produk</small>
                    </div>
                </div>
            `).join("") || '<div class="empty-state">Belum ada kategori.</div>'}
        </div>

        <div class="panel">
            <h3 style="font-size:15px;margin-bottom:12px">Informasi</h3>
            <p style="font-size:12px;color:#888;line-height:1.8">
                Kategori pada versi ini mengikuti kategori produk. Untuk menambahkan kategori baru, buat produk dan pilih kategori yang tersedia pada formulir produk.
            </p>
        </div>
    `;
}

// ===============================
// ADMIN ORDERS
// ===============================

function orderTable(data, compact = false) {
    if (!data.length) {
        return '<div class="empty-state"><div>📦</div>Belum ada pesanan.</div>';
    }

    return `
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Invoice</th>
                        <th>Pelanggan</th>
                        <th>Total</th>
                        <th>Status</th>
                        ${compact ? "" : "<th>Aksi</th>"}
                    </tr>
                </thead>
                <tbody>
                    ${data.map(order => `
                        <tr>
                            <td><b>${safe(order.invoice)}</b></td>
                            <td>${safe(order.customer)}</td>
                            <td>${rupiah(order.total)}</td>
                            <td><span class="badge ${order.status === "Selesai" ? "green" : order.status === "Dibatalkan" ? "red" : ""}">${safe(order.status)}</span></td>
                            ${compact ? "" : `
                                <td>
                                    <button class="action-btn" onclick="openOrderDetail('${order.invoice}')">Detail</button>
                                </td>
                            `}
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}

function renderOrders() {
    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Manajemen Pesanan</h3>
            <p>Periksa pesanan pelanggan dan perbarui statusnya.</p>
        </div>

        <div class="panel">
            <div class="panel-heading">
                <h3>Semua Pesanan</h3>
                <span class="badge">${orders.length} pesanan</span>
            </div>
            ${orderTable(orders.slice().reverse())}
        </div>
    `;
}

function openOrderDetail(invoice) {
    const order = orders.find(item => item.invoice === invoice);
    if (!order) return;

    document.getElementById("modalBody").innerHTML = `
        <h3>Detail Pesanan</h3>
        <p style="font-size:12px;margin-bottom:10px"><b>Invoice:</b> ${safe(order.invoice)}</p>
        <p style="font-size:12px;margin-bottom:10px"><b>Nama:</b> ${safe(order.customer)}</p>
        <p style="font-size:12px;margin-bottom:10px"><b>Alamat:</b> ${safe(order.address)}</p>
        <p style="font-size:12px;margin-bottom:10px"><b>Pembayaran:</b> ${safe(order.payment)}</p>
        <p style="font-size:12px;margin-bottom:10px"><b>Total:</b> ${rupiah(order.total)}</p>

        <div class="form-group">
            <label>Ubah Status Pesanan</label>
            <select id="newOrderStatus">
                ${["Menunggu Konfirmasi", "Diproses", "Dikirim", "Selesai", "Dibatalkan"].map(status => `
                    <option value="${status}" ${order.status === status ? "selected" : ""}>${status}</option>
                `).join("")}
            </select>
        </div>

        <button class="primary-btn" onclick="updateOrder('${order.invoice}')">Simpan Status</button>
    `;

    openModal();
}

function updateOrder(invoice) {
    const order = orders.find(item => item.invoice === invoice);
    const status = document.getElementById("newOrderStatus").value;

    if (!order) return;

    order.status = status;
    saveData();
    closeModal();
    renderOrders();
    showToast("Status pesanan berhasil diperbarui!");
}

// ===============================
// ADMIN CUSTOMERS
// ===============================

function renderCustomers() {
    const customers = users.filter(user => user.role === "user");

    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Data Pelanggan</h3>
            <p>Daftar akun pelanggan yang terdaftar di SAVORE.</p>
        </div>

        <div class="panel">
            <div class="panel-heading">
                <h3>Daftar Pelanggan</h3>
                <span class="badge">${customers.length} pelanggan</span>
            </div>

            <div class="table-wrap">
                <table>
                    <thead>
                        <tr><th>Nama</th><th>Email</th><th>Jumlah Pesanan</th></tr>
                    </thead>
                    <tbody>
                        ${customers.map(customer => `
                            <tr>
                                <td><b>${safe(customer.name)}</b></td>
                                <td>${safe(customer.email)}</td>
                                <td>${orders.filter(order => order.email === customer.email).length} pesanan</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// ===============================
// ADMIN REPORTS
// ===============================

function renderReports() {
    const completed = orders.filter(order => order.status === "Selesai");
    const sales = completed.reduce((sum, order) => sum + order.total, 0);

    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Laporan Penjualan</h3>
            <p>Ringkasan penjualan berdasarkan pesanan yang selesai.</p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon">💵</div>
                <small>Total Pendapatan Selesai</small>
                <h3>${rupiah(sales)}</h3>
            </div>
            <div class="stat-card">
                <div class="stat-icon">✅</div>
                <small>Pesanan Selesai</small>
                <h3>${completed.length}</h3>
            </div>
        </div>

        <div class="panel">
            <div class="panel-heading">
                <h3>Riwayat Penjualan</h3>
                <button class="action-btn" onclick="window.print()">Cetak Laporan</button>
            </div>
            ${orderTable(completed)}
        </div>
    `;
}

// ===============================
// USER HOME
// ===============================

function renderHome() {
    document.getElementById("content").innerHTML = `
        <section class="hero">
            <div>
                <small style="color:#D77732;font-weight:700">WELCOME TO SAVORE</small>
                <h1>Good Food.<br>Great Moments.</h1>
                <p>Temukan makanan favoritmu dan nikmati setiap gigitannya.</p>
                <button class="primary-btn" onclick="navigate('menu')">Jelajahi Menu →</button>
            </div>
            <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=700" alt="Makanan">
        </section>

        <div class="page-intro">
            <h3>Menu Favorit</h3>
            <p>Beberapa pilihan makanan yang siap menemani harimu.</p>
        </div>

        <div class="product-grid">
            ${products.slice(0, 3).map(productCard).join("")}
        </div>
    `;
}

// ===============================
// USER MENU & SEARCH
// ===============================

function productCard(product) {
    return `
        <div class="product-card">
            <img src="${safe(product.image)}" alt="${safe(product.name)}">
            <div class="product-info">
                <small>${safe(product.category)}</small>
                <h4>${safe(product.name)}</h4>
                <p>${safe(product.description)}</p>
                <div class="product-bottom">
                    <span class="product-price">${rupiah(product.price)}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">+</button>
                </div>
            </div>
        </div>
    `;
}

function renderMenu() {
    const categories = ["Semua", ...new Set(products.map(product => product.category))];

    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Temukan Menu Favoritmu</h3>
            <p>Pilih makanan dan minuman kesukaanmu di SAVORE.</p>
        </div>

        <div class="section-actions" style="margin-bottom:18px">
            <input class="search-input" id="menuSearch" placeholder="Cari makanan..." oninput="filterMenu()">
        </div>

        <div class="category-grid">
            ${categories.map(category => `
                <button class="category-btn ${activeCategory === category ? "active" : ""}"
                    onclick="chooseCategory('${category}')">${category}</button>
            `).join("")}
        </div>

        <div class="product-grid" id="menuProducts">
            ${products.map(productCard).join("")}
        </div>
    `;
}

function chooseCategory(category) {
    activeCategory = category;
    renderMenu();
    filterMenu();
}

function filterMenu() {
    const search = document.getElementById("menuSearch").value.toLowerCase();

    const filtered = products.filter(product => {
        const matchName = product.name.toLowerCase().includes(search);
        const matchCategory = activeCategory === "Semua" || product.category === activeCategory;
        return matchName && matchCategory;
    });

    document.getElementById("menuProducts").innerHTML =
        filtered.length
            ? filtered.map(productCard).join("")
            : '<div class="empty-state">Makanan tidak ditemukan.</div>';
}

// ===============================
// USER CART
// ===============================

function addToCart(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveData();
    showToast(product.name + " ditambahkan ke keranjang!");
}

function changeQty(id, amount) {
    const item = cart.find(product => product.id === id);
    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveData();
    renderCart();
}

function renderCart() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Keranjang Belanja</h3>
            <p>Periksa kembali makanan pilihanmu sebelum checkout.</p>
        </div>

        <div class="panel">
            ${cart.length ? cart.map(item => `
                <div class="cart-item">
                    <img src="${safe(item.image)}" alt="">
                    <div class="cart-item-info">
                        <b>${safe(item.name)}</b>
                        <small>${rupiah(item.price)}</small>
                    </div>
                    <div class="quantity">
                        <button onclick="changeQty(${item.id}, -1)">−</button>
                        <b>${item.qty}</b>
                        <button onclick="changeQty(${item.id}, 1)">+</button>
                    </div>
                </div>
            `).join("") : '<div class="empty-state"><div>🛒</div>Keranjang kamu masih kosong.</div>'}
        </div>

        ${cart.length ? `
            <div class="panel">
                <div class="panel-heading">
                    <b>Total Belanja</b>
                    <h3>${rupiah(subtotal)}</h3>
                </div>
                <button class="primary-btn" style="width:100%" onclick="renderCheckout()">Lanjut Checkout →</button>
            </div>
        ` : `
            <button class="primary-btn" onclick="navigate('menu')">Lihat Menu</button>
        `}
    `;
}

// ===============================
// USER CHECKOUT
// ===============================

function renderCheckout() {
    if (!cart.length) {
        showToast("Keranjang masih kosong!");
        navigate("menu");
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = 10000;

    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Checkout Pesanan</h3>
            <p>Lengkapi informasi pengiriman dan pembayaran.</p>
        </div>

        <div class="panel">
            <h3 style="font-size:15px;margin-bottom:18px">Informasi Pengiriman</h3>

            <div class="form-group">
                <label>Nama Penerima</label>
                <input id="checkoutName" value="${safe(currentUser.name)}">
            </div>

            <div class="form-group">
                <label>Nomor Telepon</label>
                <input id="checkoutPhone" placeholder="08xxxxxxxxxx">
            </div>

            <div class="form-group">
                <label>Alamat Lengkap</label>
                <textarea id="checkoutAddress" rows="3" placeholder="Masukkan alamat pengiriman"></textarea>
            </div>

            <div class="form-group">
                <label>Metode Pembayaran</label>
                <select id="checkoutPayment">
                    <option value="Transfer Bank">Transfer Bank</option>
                    <option value="E-Wallet">E-Wallet</option>
                    <option value="COD">Bayar di Tempat (COD)</option>
                </select>
            </div>
        </div>

        <div class="panel">
            <h3 style="font-size:15px;margin-bottom:18px">Ringkasan Belanja</h3>
            ${cart.map(item => `
                <div style="display:flex;justify-content:space-between;font-size:12px;margin:12px 0">
                    <span>${safe(item.name)} × ${item.qty}</span>
                    <b>${rupiah(item.price * item.qty)}</b>
                </div>
            `).join("")}

            <div style="border-top:1px solid #eee;padding-top:15px;margin-top:15px">
                <p style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:10px">
                    <span>Subtotal</span><b>${rupiah(subtotal)}</b>
                </p>
                <p style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:10px">
                    <span>Ongkos Kirim</span><b>${rupiah(shipping)}</b>
                </p>
                <h3 style="display:flex;justify-content:space-between;font-size:17px">
                    <span>Total</span><span>${rupiah(subtotal + shipping)}</span>
                </h3>
            </div>

            <button class="primary-btn" style="width:100%;margin-top:20px" onclick="placeOrder()">
                Buat Pesanan
            </button>
        </div>
    `;
}

function placeOrder() {
    const name = document.getElementById("checkoutName").value.trim();
    const phone = document.getElementById("checkoutPhone").value.trim();
    const address = document.getElementById("checkoutAddress").value.trim();
    const payment = document.getElementById("checkoutPayment").value;

    if (!name || !phone || !address) {
        alert("Lengkapi nama, nomor telepon, dan alamat terlebih dahulu!");
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = 10000;

    const invoice = "SV-" + Date.now().toString().slice(-9);

    const newOrder = {
        invoice,
        email: currentUser.email,
        customer: name,
        phone,
        address,
        payment,
        items: [...cart],
        subtotal,
        shipping,
        total: subtotal + shipping,
        status: "Menunggu Konfirmasi",
        date: new Date().toISOString()
    };

    orders.push(newOrder);
    cart = [];

    saveData();

    document.getElementById("content").innerHTML = `
        <div class="panel" style="text-align:center;padding:50px 20px">
            <div style="font-size:55px;margin-bottom:15px">🎉</div>
            <h2 style="color:var(--brown);font-size:23px">Pesanan Berhasil Dibuat!</h2>
            <p style="font-size:13px;color:#888;margin:12px 0">Terima kasih sudah memesan di SAVORE.</p>
            <p style="font-size:13px;margin-bottom:20px">Nomor Invoice: <b>${invoice}</b></p>
            <p style="font-size:12px;color:#888;margin-bottom:22px">
                Pembayaran: ${safe(payment)}<br>
                Total: <b>${rupiah(newOrder.total)}</b>
            </p>
            <button class="primary-btn" onclick="navigate('history')">Lihat Pesanan Saya</button>
        </div>
    `;
}

// ===============================
// USER ORDER HISTORY
// ===============================

function renderHistory() {
    const myOrders = orders.filter(order => order.email === currentUser.email).slice().reverse();

    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Pesanan Saya</h3>
            <p>Lihat status dan riwayat transaksi kamu.</p>
        </div>

        <div class="panel">
            ${myOrders.length ? orderTable(myOrders, true).replace(/<table>/, '<table>') : `
                <div class="empty-state"><div>📦</div>Kamu belum memiliki pesanan.</div>
            `}
            ${myOrders.map(order => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <b>${safe(order.invoice)}</b>
                        <small>${new Date(order.date).toLocaleDateString("id-ID")} · ${rupiah(order.total)}</small>
                        <small>Status: <span class="badge ${order.status === "Selesai" ? "green" : order.status === "Dibatalkan" ? "red" : ""}">${safe(order.status)}</span></small>
                    </div>
                    <button class="action-btn" onclick="showTracking('${order.invoice}')">Lacak</button>
                </div>
            `).join("")}
        </div>
    `;
}

function showTracking(invoice) {
    const order = orders.find(item => item.invoice === invoice);
    if (!order) return;

    document.getElementById("modalBody").innerHTML = `
        <h3>Status Pesanan</h3>
        <p style="font-size:12px;color:#888;margin-bottom:20px">${safe(order.invoice)}</p>

        ${["Menunggu Konfirmasi", "Diproses", "Dikirim", "Selesai"].map((status, index) => {
            const stages = ["Menunggu Konfirmasi", "Diproses", "Dikirim", "Selesai"];
            const currentIndex = stages.indexOf(order.status);
            const active = currentIndex >= index;

            return `
                <div style="padding:12px;border-left:3px solid ${active ? "#FF8C42" : "#eee"};margin-left:8px;margin-bottom:8px">
                    <b style="font-size:13px;color:${active ? "#8B4513" : "#aaa"}">${active ? "✓" : "○"} ${status}</b>
                </div>
            `;
        }).join("")}

        ${order.status === "Dibatalkan" ? '<p style="color:#D65349;font-size:13px;margin-top:15px">Pesanan dibatalkan.</p>' : ""}
        <p style="font-size:12px;margin-top:15px">Total: <b>${rupiah(order.total)}</b></p>
    `;

    openModal();
}

// ===============================
// USER PROFILE
// ===============================

function renderProfile() {
    document.getElementById("content").innerHTML = `
        <div class="page-intro">
            <h3>Profil Saya</h3>
            <p>Informasi akun SAVORE kamu.</p>
        </div>

        <div class="panel" style="max-width:650px">
            <div style="display:flex;align-items:center;gap:15px;margin-bottom:25px">
                <div class="avatar" style="width:65px;height:65px;font-size:22px">
                    ${safe(currentUser.name.charAt(0).toUpperCase())}
                </div>
                <div>
                    <h3>${safe(currentUser.name)}</h3>
                    <small style="color:#888">${safe(currentUser.email)}</small>
                </div>
            </div>

            <div class="form-group">
                <label>Nama Lengkap</label>
                <input id="profileName" value="${safe(currentUser.name)}">
            </div>

            <div class="form-group">
                <label>Email</label>
                <input value="${safe(currentUser.email)}" disabled>
            </div>

            <button class="primary-btn" onclick="saveProfile()">Simpan Perubahan</button>
        </div>
    `;
}

function saveProfile() {
    const name = document.getElementById("profileName").value.trim();

    if (!name) {
        alert("Nama tidak boleh kosong!");
        return;
    }

    const user = users.find(item => item.email === currentUser.email);

    if (user) user.name = name;

    currentUser.name = name;
    sessionStorage.setItem("savore_current_user", JSON.stringify(currentUser));

    saveData();
    openApplication();
    showToast("Profil berhasil diperbarui!");
}


function compressProductImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = function(event) {
            const image = new Image();

            image.onload = function() {
                const canvas = document.createElement("canvas");

                const maxSize = 800;

                let width = image.width;
                let height = image.height;

                if (width > height && width > maxSize) {
                    height = Math.round(height * maxSize / width);
                    width = maxSize;
                } else if (height > maxSize) {
                    width = Math.round(width * maxSize / height);
                    height = maxSize;
                }

                canvas.width = width;
                canvas.height = height;

                const context = canvas.getContext("2d");
                context.drawImage(image, 0, 0, width, height);

                resolve(canvas.toDataURL("image/webp", 0.75));
            };

            image.onerror = reject;
            image.src = event.target.result;
        };

        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}


// ===============================
// MODAL
// ===============================

function openModal() {
    document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
    document.getElementById("modal").classList.add("hidden");
}

// ===============================
// BASIC TEXT SAFETY
// ===============================

function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// ===============================
// START APPLICATION
// ===============================

saveData();

if (currentUser) {
    openApplication();
} else {
    document.getElementById("authPage").classList.remove("hidden");
    document.getElementById("appPage").classList.add("hidden");
}