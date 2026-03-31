// Дані про товари
const products = [
    { name: "Мишка Logitech G502", price: 2500, cat: "периферія", img: "images/мишка.jpg.webp" },
    { name: "RTX 4070 Super", price: 32000, cat: "залізо", img: "images/відеокарта.jpg.webp" },
    { name: "Монітор Samsung Odyssey", price: 15000, cat: "монітори", img: "images/монітор.avif" },
    { name: "Клавіатура Keychron K2", price: 4500, cat: "периферія", img: "images/клавіатура1.jpg" },
    { name: "Процесор Intel i9-14900K", price: 24000, cat: "залізо", img: "images/процесор.jpg" }
];

const setups = [
    { img: "https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=600", title: "Minimalist Setup", desc: "Ідеально для програмістів.", sale: "-10%" },
    { img: "https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?q=80&w=600", title: "Neon Gamer Zone", desc: "Для стрімів та ігор.", sale: "-15%" },
    { img: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=600", title: "Office Pro", desc: "Максимальна продуктивність.", sale: "NEW" }
];

// Карусель 
let currentSlide = 1;
function showSlide() {
    const title = document.getElementById("promo-title");
    const text = document.getElementById("promo-text");
    if (currentSlide === 1) { title.innerText = "RTX 5090 вже тут!"; text.innerText = "Потужність без меж."; }
    if (currentSlide === 2) { title.innerText = "Знижки на периферію!"; text.innerText = "-30% на все ігрове обладнання."; }
    if (currentSlide === 3) { title.innerText = "Збери свій ПК"; text.innerText = "Безкоштовна консультація фахівців."; }
}

document.getElementById("nextBtn").onclick = () => {
    currentSlide = currentSlide >= 3 ? 1 : currentSlide + 1;
    showSlide();
};

document.getElementById("prevBtn").onclick = () => {
    currentSlide = currentSlide <= 1 ? 3 : currentSlide - 1;
    showSlide();
};

// --- Фільтрація та показ товарів ---
function show(category) {
    const grid = document.getElementById("product-grid");
    const sortType = document.getElementById("sortPrice").value;
    grid.innerHTML = "";

    // Копіюємо та сортуємо
    let filtered = [...products];
    if (category !== 'все') filtered = filtered.filter(p => p.cat === category);
    
    if (sortType === "low") filtered.sort((a, b) => a.price - b.price);
    if (sortType === "high") filtered.sort((a, b) => b.price - a.price);

    filtered.forEach(p => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>${p.price} грн</p>
                <button class="buy-btn">В кошик</button>
            </div>
        `;
    });
}

// Оновлення при зміні сортування
document.getElementById("sortPrice").onchange = () => show('все');

// Реклама з таймером
setTimeout(() => {
    document.getElementById("reklama").classList.remove("hidden");
    let s = 5;
    const timer = setInterval(() => {
        s--;
        document.getElementById("sek").innerText = s;
        if (s <= 0) {
            clearInterval(timer);
            document.getElementById("btn-close").disabled = false;
            document.getElementById("btn-close").innerText = "Закрити";
        }
    }, 1000);
}, 3000);

document.getElementById("btn-close").onclick = () => {
    document.getElementById("reklama").classList.add("hidden");
};

// Модалки
document.getElementById("cartBtn").onclick = () => document.getElementById("cart-modal").classList.remove("hidden");
document.getElementById("close-cart").onclick = () => document.getElementById("cart-modal").classList.add("hidden");

// Кнопка вгору
window.onscroll = () => {
    const btn = document.getElementById("vhoru");
    btn.style.display = window.scrollY > 400 ? "block" : "none";
};
document.getElementById("vhoru").onclick = () => window.scrollTo({top: 0, behavior: 'smooth'});

// Початковий запуск
window.onload = () => show('все');