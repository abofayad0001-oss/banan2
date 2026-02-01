// بيانات المنتجات (20 منتجًا مع صور كوتشات حقيقية مختلفة)
const products = [
    {
        id: 1,
        name: "كوتش شخصي للنجاح",
        description: "جلسات كوتشين فردية لتحقيق أهدافك الشخصية والمهنية.",
        price: "500 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=320&h=220&fit=crop",
        category: "coaching"
    },
    {
        id: 2,
        name: "تدريب على الإدارة الزمنية",
        description: "دورة تدريبية شاملة لإدارة الوقت بفعالية.",
        price: "300 ريال",
        rating: 4,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=220&fit=crop",
        category: "training"
    },
    {
        id: 3,
        name: "كوتش للصحة النفسية",
        description: "دعم نفسي وكوتشين لتحسين الصحة العقلية.",
        price: "400 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=320&h=220&fit=crop",
        category: "coaching"
    },
    {
        id: 4,
        name: "تدريب على التواصل الفعال",
        description: "مهارات التواصل في العمل والحياة اليومية.",
        price: "350 ريال",
        rating: 4,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=220&fit=crop",
        category: "training"
    },
    {
        id: 5,
        name: "كوتش رياضي",
        description: "كوتشين للرياضيين لتحسين الأداء البدني.",
        price: "450 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=320&h=220&fit=crop",
        category: "coaching"
    },
    {
        id: 6,
        name: "تدريب على القيادة",
        description: "دورة لتطوير مهارات القيادة والإدارة.",
        price: "600 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=220&fit=crop",
        category: "training"
    },
    {
        id: 7,
        name: "كوتش للعلاقات",
        description: "كوتشين لتحسين العلاقات الشخصية والزوجية.",
        price: "400 ريال",
        rating: 4,
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=320&h=220&fit=crop",
        category: "coaching"
    },
    {
        id: 8,
        name: "تدريب على التسويق الرقمي",
        description: "أساسيات التسويق عبر الإنترنت.",
        price: "500 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=220&fit=crop",
        category: "training"
    },
    {
        id: 9,
        name: "كوتش مالي",
        description: "إرشادات لإدارة الأمور المالية والاستثمار.",
        price: "550 ريال",
        rating: 4,
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=320&h=220&fit=crop",
        category: "coaching"
    },
    {
        id: 10,
        name: "تدريب على البرمجة",
        description: "دورة للمبتدئين في البرمجة.",
        price: "700 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=320&h=220&fit=crop",
        category: "training"
    },
    {
        id: 11,
        name: "كوتش للأعمال",
        description: "كوتشين لرواد الأعمال والشركات.",
        price: "600 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=220&fit=crop",
        category: "coaching"
    },
    {
        id: 12,
        name: "تدريب على التصوير",
        description: "مهارات التصوير الفوتوغرافي الاحترافي.",
        price: "450 ريال",
        rating: 4,
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=320&h=220&fit=crop",
        category: "training"
    },
    {
        id: 13,
        name: "كوتش للصحة الجسدية",
        description: "نصائح للحفاظ على اللياقة البدنية.",
        price: "350 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=320&h=220&fit=crop",
        category: "coaching"
    },
    {
        id: 14,
        name: "تدريب على الكتابة",
        description: "تطوير مهارات الكتابة الإبداعية.",
        price: "400 ريال",
        rating: 4,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=220&fit=crop",
        category: "training"
    },
    {
        id: 15,
        name: "كوتش للتعليم",
        description: "كوتشين للمعلمين والطلاب.",
        price: "500 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=320&h=220&fit=crop",
        category: "coaching"
    },
    {
        id: 16,
        name: "تدريب على الطبخ",
        description: "دورة لتعلم الطبخ المنزلي.",
        price: "300 ريال",
        rating: 4,
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=320&h=220&fit=crop",
        category: "training"
    },
    {
        id: 17,
        name: "كوتش للسفر",
        description: "نصائح للسفر والاستكشاف.",
        price: "250 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=220&fit=crop",
        category: "coaching"
    },
    {
        id: 18,
        name: "تدريب على الرسم",
        description: "مهارات الرسم والفنون البصرية.",
        price: "400 ريال",
        rating: 4,
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=320&h=220&fit=crop",
        category: "training"
    },
    {
        id: 19,
        name: "كوتش للرياضة",
        description: "كوتشين للرياضيين المحترفين.",
        price: "550 ريال",
        rating: 5,
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=320&h=220&fit=crop",
        category: "coaching"
    },
    {
        id: 20,
        name: "تدريب على اللغات",
        description: "تعلم لغات جديدة بفعالية.",
        price: "450 ريال",
        rating: 4,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=220&fit=crop",
        category: "training"
    }
];

// عناصر DOM
const themeToggle = document.getElementById('theme-toggle');
const searchInput = document.getElementById('search-input');
const filterBtns = document.querySelectorAll('.filter-btn');
const productsGrid = document.getElementById('products-grid');
const productModal = document.getElementById('product-modal');
const orderModal = document.getElementById('order-modal');
const ctaOrderBtn = document.getElementById('cta-order');
const modalOrderBtn = document.getElementById('modal-order');
const orderForm = document.getElementById('order-form');
const submitBtn = document.getElementById('submit-btn');

// متغيرات عامة
let currentFilter = 'all';
let currentSearch = '';

// تحميل المنتجات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
});

// إعداد event listeners
function setupEventListeners() {
    // تبديل الثيم
    themeToggle.addEventListener('click', toggleTheme);

    // البحث
    searchInput.addEventListener('input', handleSearch);

    // الفلاتر
    filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });

    // مودال المنتج
    document.querySelectorAll('.close').forEach(close => {
        close.addEventListener('click', closeModal);
    });

    // مودال الطلب
    ctaOrderBtn.addEventListener('click', openOrderModal);
    modalOrderBtn.addEventListener('click', openOrderModal);

    // نموذج الطلب
    orderForm.addEventListener('submit', handleOrderSubmit);

    // إغلاق المودال عند النقر خارج المحتوى
    window.addEventListener('click', (e) => {
        if (e.target === productModal) closeModal();
        if (e.target === orderModal) closeModal();
    });
}

// تبديل الثيم
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    updateThemeStyles(newTheme);
}

function updateThemeStyles(theme) {
    if (theme === 'dark') {
        document.documentElement.style.setProperty('--background-color', '#121212');
        document.documentElement.style.setProperty('--text-color', '#E0E0E0');
        document.documentElement.style.setProperty('--card-bg', '#1E1E1E');
        document.documentElement.style.setProperty('--shadow', '0 8px 16px rgba(0, 0, 0, 0.5)');
    } else {
        document.documentElement.style.setProperty('--background-color', '#FFFFFF');
        document.documentElement.style.setProperty('--text-color', '#000000');
        document.documentElement.style.setProperty('--card-bg', '#F5F5F5');
        document.documentElement.style.setProperty('--shadow', '0 4px 6px rgba(0, 0, 0, 0.1)');
    }
}

// تحميل المنتجات
function loadProducts() {
    productsGrid.innerHTML = '';
    const filteredProducts = filterProducts();
    filteredProducts.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        productsGrid.appendChild(productCard);
    });
}

// إنشاء بطاقة المنتج
function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.setProperty('--i', index);
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <h4>${product.name}</h4>
        <div class="price">${product.price}</div>
        <div class="rating">${createStars(product.rating)}</div>
    `;
    card.addEventListener('click', () => openProductModal(product));
    return card;
}

// إنشاء النجوم للتقييم
function createStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += `<span class="star">${i <= rating ? '★' : '☆'}</span>`;
    }
    return stars;
}

// فلترة المنتجات
function filterProducts() {
    return products.filter(product => {
        const matchesFilter = currentFilter === 'all' || product.category === currentFilter;
        const matchesSearch = product.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                              product.description.toLowerCase().includes(currentSearch.toLowerCase());
        return matchesFilter && matchesSearch;
    });
}

// معالجة البحث
function handleSearch(e) {
    currentSearch = e.target.value;
    loadProducts();
}

// معالجة الفلتر
function handleFilter(e) {
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    currentFilter = e.target.getAttribute('data-filter');
    loadProducts();
}

// فتح مودال المنتج
function openProductModal(product) {
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-image').alt = product.name;
    document.getElementById('modal-description').textContent = product.description;
    document.getElementById('modal-rating').innerHTML = createStars(product.rating);
    document.getElementById('modal-price').textContent = `السعر: ${product.price}`;
    productModal.style.display = 'block';
    productModal.setAttribute('aria-hidden', 'false');
}

// فتح مودال الطلب
function openOrderModal() {
    orderModal.style.display = 'block';
    orderModal.setAttribute('aria-hidden', 'false');
}

// إغلاق المودال
function closeModal() {
    productModal.style.display = 'none';
    orderModal.style.display = 'none';
    productModal.setAttribute('aria-hidden', 'true');
    orderModal.setAttribute('aria-hidden', 'true');
}

// معالجة إرسال الطلب
function handleOrderSubmit(e) {
    e.preventDefault();
    const formData = new FormData(orderForm);
    const name = formData.get('name');
    const address = formData.get('address');
    const phone = formData.get('phone');
    const size = formData.get('size');
    const color = formData.get('color');
    const product = formData.get('product');

    // إنشاء رسالة WhatsApp
    const message = `مرحبا، أريد طلب المنتج التالي:
الاسم: ${name}
العنوان: ${address}
رقم الهاتف: ${phone}
المقاس: ${size}
اللون: ${color}
المنتج: ${product}`;

    // افتح WhatsApp مع الرسالة (استبدل الرقم برقمك)
    const whatsappUrl = `https://wa.me/01124043956?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // إغلاق المودال
    closeModal();
    // إعادة تعيين النموذج
    orderForm.reset();
}