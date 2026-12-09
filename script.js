// Is file mein JSX nahi hai, is liye build step ki zaroorat nahi. h = React.createElement
const h = React.createElement, { useState, useEffect, useMemo } = React;
const money = v => "$" + v.toFixed(2);
const CATS = ["All", "Electronics", "Fashion", "Home", "Sports"];
const PRODUCTS = [
    { id: 1, n: "Wireless Headphones", c: "Electronics", p: 89, r: 4.6, b: "Best seller", d: "Over-ear, 30 hour battery and noise reduction for calls and music.", g: ["#3b5bdb", "#15aabf"] },
    { id: 2, n: "Smart Watch", c: "Electronics", p: 129, r: 4.4, d: "Tracks steps, sleep and heart rate. Water resistant to 50 metres.", g: ["#364fc7", "#845ef7"] },
    { id: 3, n: "Portable Speaker", c: "Electronics", p: 54, r: 4.3, b: "New", d: "Pocket-size Bluetooth speaker with deep bass and 12 hours of play.", g: ["#0b7285", "#2f9e44"] },
    { id: 4, n: "Classic Denim Jacket", c: "Fashion", p: 75, r: 4.5, d: "Durable cotton denim with a relaxed fit. Goes with everything.", g: ["#1864ab", "#5c7cfa"] },
    { id: 5, n: "Everyday Sneakers", c: "Fashion", p: 68, r: 4.7, b: "Best seller", d: "Light, cushioned and easy to clean. Great for daily walks.", g: ["#e8590c", "#f59f00"] },
    { id: 6, n: "Leather Backpack", c: "Fashion", p: 110, r: 4.6, d: "Fits a 15 inch laptop, with a padded back and hidden pocket.", g: ["#7b4a2b", "#c08457"] },
    { id: 7, n: "Ceramic Coffee Set", c: "Home", p: 42, r: 4.4, d: "Four hand-glazed mugs and a serving tray. Dishwasher safe.", g: ["#b5651d", "#e8a317"] },
    { id: 8, n: "Linen Throw Blanket", c: "Home", p: 59, r: 4.8, b: "New", d: "Soft, breathable linen that keeps the living room cosy.", g: ["#868e96", "#ced4da"] },
    { id: 9, n: "Desk Lamp", c: "Home", p: 38, r: 4.2, d: "Adjustable arm with three brightness levels and a USB port.", g: ["#f08c00", "#ffd43b"] },
    { id: 10, n: "Yoga Mat Pro", c: "Sports", p: 35, r: 4.5, d: "Non-slip, 6 mm thick and easy to roll up and carry.", g: ["#2b8a3e", "#82c91e"] },
    { id: 11, n: "Running Bottle", c: "Sports", p: 19, r: 4.1, d: "Insulated steel bottle that keeps drinks cold for 24 hours.", g: ["#0ca678", "#15aabf"] },
    { id: 12, n: "Adjustable Dumbbells", c: "Sports", p: 149, r: 4.7, b: "Best seller", d: "Swap weights from 2 to 20 kg in seconds. Saves space at home.", g: ["#c92a2a", "#e8590c"] }
];
const grad = g => ({ background: `linear-gradient(135deg,${g[0]},${g[1]})` });

// ---- custom hook: state that is saved in the browser ----
function useStored(key, init) {
    const [v, setV] = useState(() => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init } catch (e) { return init } });
    useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch (e) { } }, [key, v]);
    return [v, setV];
}

// ---- small reusable components ----
const Img = ({ p }) => h("img", { src: "images/product" + p.id + ".jpg", alt: p.n, loading: "lazy", onError: e => e.target.remove() });
const CartBadge = ({ count }) => count > 0 ? h("span", { className: "badge", "aria-hidden": "true" }, count) : null;
function Navbar({ count, search, onSearch, onCart }) {
    return h("header", { className: "nav" },
        h("div", { className: "logo" }, "Kora", h("i", null, ".")),
        h("input", { type: "search", placeholder: "Search products", value: search, onChange: e => onSearch(e.target.value), "aria-label": "Search products" }),
        h("button", { className: "cartbtn", onClick: onCart, "aria-label": "Open cart, " + count + " items" }, "Cart", h(CartBadge, { count })));
}
function CategoryTabs({ cats, active, counts, onChange }) {
    return h("div", { className: "tabs", role: "tablist", "aria-label": "Product categories" },
        cats.map(c => h("button", { key: c, role: "tab", className: "tab", "aria-selected": c === active, onClick: () => onChange(c) }, c, h("small", null, counts[c]))));
}
function ProductCard({ p, onAdd, onOpen }) {
    return h("article", { className: "card" },
        h("button", { className: "pic", style: grad(p.g), onClick: () => onOpen(p), "aria-label": "View details for " + p.n }, p.b && h("em", null, p.b), h(Img, { p })),
        h("div", { className: "cb" }, h("h3", null, p.n), h("div", { className: "m" }, p.c + " · ★ " + p.r),
            h("div", { className: "pr" }, h("b", null, money(p.p)), h("button", { className: "add", onClick: () => onAdd(p) }, "Add to cart"))));
}
function CartItem({ p, qty, onQty, onRemove }) {
    return h("div", { className: "it" },
        h("div", { className: "th", style: grad(p.g) }, h(Img, { p })),
        h("div", null, h("b", null, p.n), h("div", { className: "qty" },
            h("button", { onClick: () => onQty(p.id, -1), "aria-label": "Decrease quantity" }, "−"), h("span", { "aria-live": "polite" }, qty),
            h("button", { onClick: () => onQty(p.id, 1), "aria-label": "Increase quantity" }, "+")),
            h("button", { className: "rm", onClick: () => onRemove(p.id) }, "Remove")),
        h("b", null, money(p.p * qty)));
}
function CartDrawer({ lines, total, onClose, onQty, onRemove, onCheckout }) {
    const FREE = 100, left = Math.max(0, FREE - total);
    return h("div", { className: "ov", onClick: e => e.target === e.currentTarget && onClose() },
        h("aside", { className: "drawer", role: "dialog", "aria-modal": "true", "aria-label": "Shopping cart" },
            h("div", { className: "dh" }, h("h2", null, "Your cart"), h("button", { className: "x", onClick: onClose, "aria-label": "Close cart", autoFocus: true }, "×")),
            lines.length ? h("div", { className: "items" }, lines.map(l => h(CartItem, { key: l.p.id, p: l.p, qty: l.qty, onQty, onRemove }))) : h("p", { className: "m", style: { color: "var(--mute)" } }, "Your cart is empty. Add something you like."),
            h("div", { className: "ship" }, left > 0 ? "Add " + money(left) + " more for free shipping" : "You get free shipping 🎉", h("div", { className: "prog" }, h("div", { style: { width: Math.min(100, total / FREE * 100) + "%" } }))),
            h("div", { className: "tot" }, h("span", null, "Total"), h("span", null, money(total))),
            h("button", { className: "co", disabled: !lines.length, onClick: onCheckout }, "Checkout")));
}
function ProductModal({ p, onClose, onAdd }) {
    return h("div", { className: "ov c", onClick: e => e.target === e.currentTarget && onClose() },
        h("div", { className: "modal", role: "dialog", "aria-modal": "true", "aria-label": p.n },
            h("div", { className: "pic", style: grad(p.g) }, h(Img, { p })),
            h("div", { className: "md" }, h("button", { className: "x", style: { alignSelf: "flex-end" }, onClick: onClose, "aria-label": "Close details", autoFocus: true }, "×"),
                h("h2", null, p.n), h("div", { className: "m", style: { color: "var(--mute)" } }, p.c + " · ★ " + p.r + " rating"), h("p", null, p.d),
                h("b", { style: { fontSize: "1.5rem" } }, money(p.p)),
                h("button", { className: "add", style: { padding: "12px" }, onClick: () => { onAdd(p); onClose() } }, "Add to cart"))));
}

// ---- main app: all state lives here and flows down as props ----
function App() {
    const [cat, setCat] = useState("All");
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("pop");
    const [cart, setCart] = useStored("kora-cart", []);
    const [drawer, setDrawer] = useState(false);
    const [sel, setSel] = useState(null);
    const [toast, setToast] = useState("");

    const count = cart.reduce((s, i) => s + i.qty, 0);
    const lines = cart.map(i => ({ p: PRODUCTS.find(x => x.id === i.id), qty: i.qty })).filter(l => l.p);
    const total = lines.reduce((s, l) => s + l.p.p * l.qty, 0);
    const q = search.trim().toLowerCase();
    const counts = useMemo(() => { const o = { All: PRODUCTS.length }; PRODUCTS.forEach(p => o[p.c] = (o[p.c] || 0) + 1); return o }, []);
    const shown = useMemo(() => {
        const l = PRODUCTS.filter(p => (cat === "All" || p.c === cat) && (!q || (p.n + " " + p.c).toLowerCase().includes(q)));
        if (sort === "lo") l.sort((a, b) => a.p - b.p); if (sort === "hi") l.sort((a, b) => b.p - a.p); if (sort === "rt") l.sort((a, b) => b.r - a.r);
        return l;
    }, [cat, q, sort]);

    useEffect(() => { document.title = (count ? "(" + count + ") " : "") + "Kora Store" }, [count]);
    useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2000); return () => clearTimeout(t) }, [toast]);
    useEffect(() => {
        const k = e => { if (e.key === "Escape") { setDrawer(false); setSel(null) } };
        document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k);
    }, []);
    useEffect(() => { document.body.style.overflow = drawer || sel ? "hidden" : "" }, [drawer, sel]);

    const add = p => { setCart(c => c.some(i => i.id === p.id) ? c.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i) : [...c, { id: p.id, qty: 1 }]); setToast(p.n + " added to cart") };
    const qty = (id, d) => setCart(c => c.map(i => i.id === id ? { ...i, qty: i.qty + d } : i).filter(i => i.qty > 0));
    const remove = id => setCart(c => c.filter(i => i.id !== id));
    const checkout = () => { setCart([]); setDrawer(false); setToast("Order placed. Thank you!") };

    return h(React.Fragment, null,
        h(Navbar, { count, search, onSearch: setSearch, onCart: () => setDrawer(true) }),
        h("main", { className: "wrap" },
            h("section", { className: "hero" }, h("h1", null, "Good things for everyday life."), h("p", null, "Free shipping on orders over $100.")),
            h("div", { className: "bar" }, h(CategoryTabs, { cats: CATS, active: cat, counts, onChange: setCat }),
                h("label", null, "Sort ", h("select", { value: sort, onChange: e => setSort(e.target.value) },
                    h("option", { value: "pop" }, "Featured"), h("option", { value: "lo" }, "Price: low to high"), h("option", { value: "hi" }, "Price: high to low"), h("option", { value: "rt" }, "Top rated")))),
            h("div", { className: "grid", role: "tabpanel" },
                shown.length ? shown.map(p => h(ProductCard, { key: p.id, p, onAdd: add, onOpen: setSel })) : h("div", { className: "empty" }, "No products found. Try another word or category."))),
        drawer && h(CartDrawer, { lines, total, onClose: () => setDrawer(false), onQty: qty, onRemove: remove, onCheckout: checkout }),
        sel && h(ProductModal, { p: sel, onClose: () => setSel(null), onAdd: add }),
        toast && h("div", { className: "toast", role: "status" }, toast));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));