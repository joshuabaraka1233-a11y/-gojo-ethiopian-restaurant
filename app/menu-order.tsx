"use client";

import { useMemo, useState } from "react";

type MenuItem = {
  name: string;
  price: number;
  category: "Mains" | "Meals" | "Combos" | "Beverages";
  description: string;
  popular?: boolean;
  spicy?: boolean;
};

const menuItems: MenuItem[] = [
  { name: "Key Wot Meal", price: 1500, category: "Meals", description: "Tender beef cubes with egg, smothered in a spicy hot sauce.", popular: true, spicy: true },
  { name: "Shiro Tegamino Meal", price: 1500, category: "Meals", description: "A savoury blend of powdered legumes and dried peas, seasoned with aromatic spices.", popular: true },
  { name: "Vegetable", price: 1500, category: "Mains", description: "Mixed vegetables with cabbage, sukuma, kale, peas, beans, tomatoes, roots, lentils and lettuce.", popular: true },
  { name: "Special Mix Dish Combo", price: 3200, category: "Combos", description: "Kitfo, Ethiopian cheese and a selection of traditional dishes." },
  { name: "Alicha Minchet", price: 1400, category: "Mains", description: "Prime beef stew in a flavourful mild sauce." },
  { name: "Kachumbari", price: 500, category: "Mains", description: "Fresh salad of tomatoes, onions and spicy peppers.", spicy: true },
  { name: "Salata", price: 300, category: "Mains", description: "Fresh green salad with green pepper, tomatoes and onions." },
  { name: "Doro Tibs", price: 1700, category: "Mains", description: "Cubed chicken sautéed with spices, onions, tomatoes, green pepper and butter. Choose hot or mild." },
  { name: "Gomen", price: 950, category: "Mains", description: "Collard greens gently simmered in a mild sauce." },
  { name: "Key Tibs", price: 1500, category: "Mains", description: "Pan-fried beef seasoned with berbere and green pepper.", popular: true },
  { name: "Fish fry", price: 1700, category: "Mains", description: "Crispy, seasoned and fried fish." },
  { name: "Mixed Dish Meal", price: 2200, category: "Meals", description: "A mix of wot and vegetables served on a traditional injera base." },
  { name: "Special Kitfo Meal", price: 1700, category: "Meals", description: "Minced lean beef with spinach and cottage cheese." },
  { name: "Dullet", price: 1700, category: "Mains", description: "Minced beef, liver and onions seasoned with aromatic spices." },
  { name: "Dry Tibs", price: 1700, category: "Mains", description: "Spiced beef, dry-fried to perfection." },
  { name: "Gomen Besiga", price: 1700, category: "Mains", description: "Tender lamb or beef with collard greens." },
  { name: "Nech Tibs Firfir", price: 1500, category: "Mains", description: "Injera mixed with pan-fried beef and Ethiopian spices." },
  { name: "Shekla Tibs", price: 1700, category: "Mains", description: "Pan-fried goat ribs with chillies.", spicy: true },
  { name: "Kikil", price: 1700, category: "Mains", description: "Tender boiled goat meat marinated in Ethiopian spices, served in soup." },
  { name: "Kitfo", price: 1700, category: "Mains", description: "Minced lean beef seasoned with spiced butter and chillies.", spicy: true },
  { name: "Brown Injera", price: 250, category: "Mains", description: "Ethiopian teff flatbread." },
  { name: "White Injera", price: 250, category: "Mains", description: "Traditional Ethiopian flatbread with a soft, spongy texture." },
  { name: "Bozena Shiro", price: 1700, category: "Mains", description: "Dried peas and beef seasoned with aromatic spices." },
  { name: "Ayeb Begomen", price: 1700, category: "Mains", description: "Cottage cheese blended with chopped greens, herbs and spices." },
  { name: "Ayib", price: 1700, category: "Mains", description: "Ethiopian-style cottage cheese." },
  { name: "Ater kik", price: 1400, category: "Mains", description: "Split yellow peas with onions, garlic, ginger and turmeric." },
  { name: "Zilzil Tibs", price: 1700, category: "Mains", description: "Tender beef steak strips pot-fried with aromatic spices." },
  { name: "Misir", price: 1400, category: "Mains", description: "Ethiopian lentil stew, rich in spices." },
  { name: "Injera", price: 250, category: "Mains", description: "Fermented teff flatbread." },
  { name: "Denich Besiga", price: 1700, category: "Mains", description: "Pan-fried beef and potatoes seasoned with aromatic spices." },
  { name: "Tibs Firfir", price: 1500, category: "Mains", description: "Beef fillet cooked with onions, garlic and chillies, served in a traditional clay pot.", spicy: true },
  { name: "Doro Wot Meal", price: 1700, category: "Meals", description: "Spicy Ethiopian chicken stew with egg and homemade cheese.", spicy: true },
  { name: "Key Minchet Meal", price: 1400, category: "Meals", description: "Beef stew in a spicy, flavourful sauce.", spicy: true },
  { name: "Workinesh Collection Combo", price: 4700, category: "Combos", description: "Combo platter featuring Ethiopian doro wot chicken stew and traditional dishes." },
  { name: "Watermelon Juice", price: 400, category: "Beverages", description: "Refreshing juice made from ripe watermelon, served chilled." },
  { name: "Ethiopian Black Spice Tea", price: 250, category: "Beverages", description: "Black tea infused with Ethiopian spices, with or without milk." },
  { name: "Soda (500 ml)", price: 250, category: "Beverages", description: "Fizzy drink in a 500 ml bottle." },
  { name: "Ethiopian Coffee", price: 200, category: "Beverages", description: "Traditional Ethiopian coffee, rich and full-bodied." },
  { name: "Ambo Water (1 l)", price: 250, category: "Beverages", description: "One litre Ambo water." },
];

const categories = ["All", "Mains", "Meals", "Combos", "Beverages"] as const;
const whatsappNumber = "254759697035";

export default function MenuOrder() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState("");
  const [orderType, setOrderType] = useState("Pickup");
  const [notes, setNotes] = useState("");

  const visibleItems = useMemo(() => menuItems.filter((item) =>
    (category === "All" || item.category === category) &&
    item.name.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);

  const cartItems = menuItems.filter((item) => (cart[item.name] || 0) > 0);
  const totalCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * cart[item.name], 0);

  function changeQuantity(name: string, amount: number) {
    setCart((current) => {
      const next = { ...current, [name]: Math.max(0, (current[name] || 0) + amount) };
      if (next[name] === 0) delete next[name];
      return next;
    });
  }

  function checkout() {
    if (!cartItems.length) return;
    const lines = cartItems.map((item) => cart[item.name] + " x " + item.name + " — KSh " + (item.price * cart[item.name]).toLocaleString("en-KE"));
    const message = [
      "Hello Gojo, I would like to place an order:",
      "",
      ...lines,
      "",
      "Estimated subtotal: KSh " + total.toLocaleString("en-KE"),
      "Order preference: " + orderType,
      customerName ? "Name: " + customerName : "",
      notes ? "Special instructions: " + notes : "",
      "",
      "Please confirm item availability, final total and collection/delivery details."
    ].filter(Boolean).join("\n");
    window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="menu" className="bg-[#291b14] px-5 py-20 text-[#f5efe4] sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-[10px] tracking-[0.34em] text-[#d8a66b]">EXPLORE · CHOOSE · ORDER</p>
          <h2 className="mt-5 font-serif text-5xl sm:text-6xl">The Gojo menu</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60">Browse the menu and prices supplied from Gojo&apos;s Uber Eats listing. Add your favourites to the basket and send an order enquiry through WhatsApp.</p>
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search dishes..." aria-label="Search menu" className="w-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/45 focus:border-[#d8a66b] md:max-w-sm" />
          <div className="flex flex-wrap gap-2">
            {categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={"border px-4 py-2 text-[10px] tracking-[0.12em] transition " + (category === item ? "border-[#d8a66b] bg-[#d8a66b] text-[#291b14]" : "border-white/20 text-white/70 hover:border-[#d8a66b]")}>{item.toUpperCase()}</button>)}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((item) => (
            <article key={item.name} className="flex flex-col border border-white/10 bg-white/[0.045] p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2">{item.popular && <span className="text-[9px] tracking-wider text-[#e6bd7f]">POPULAR</span>}{item.spicy && <span className="text-[9px] tracking-wider text-[#e99a76]">SPICY</span>}</div>
                  <h3 className="mt-2 font-serif text-2xl">{item.name}</h3>
                </div>
                <span className="whitespace-nowrap text-sm font-semibold text-[#e6bd7f]">KSh {item.price.toLocaleString("en-KE")}</span>
              </div>
              <p className="mt-3 flex-1 text-xs leading-6 text-white/55">{item.description}</p>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-[9px] uppercase tracking-[0.16em] text-white/40">{item.category}</span>
                {(cart[item.name] || 0) > 0 ? (
                  <div className="flex items-center gap-3">
                    <button aria-label={"Remove one " + item.name} onClick={() => changeQuantity(item.name, -1)} className="h-8 w-8 border border-white/30 hover:border-[#d8a66b]">−</button>
                    <span className="min-w-4 text-center text-sm">{cart[item.name]}</span>
                    <button aria-label={"Add one " + item.name} onClick={() => changeQuantity(item.name, 1)} className="h-8 w-8 bg-[#b67843] text-white hover:bg-[#92582f]">+</button>
                  </div>
                ) : <button onClick={() => changeQuantity(item.name, 1)} className="bg-[#b67843] px-4 py-2 text-[10px] font-semibold tracking-wider text-white hover:bg-[#92582f]">ADD TO ORDER +</button>}
              </div>
            </article>
          ))}
        </div>
        {visibleItems.length === 0 && <p className="py-12 text-center text-sm text-white/60">No dishes match your search.</p>}

        <div id="order" className="mt-14 grid gap-8 border border-[#b67843]/60 bg-[#20150f] p-6 sm:p-8 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#d8a66b]">YOUR SELECTION</p>
            <h3 className="mt-3 font-serif text-3xl">Your order basket</h3>
            {cartItems.length ? <div className="mt-6 space-y-4">
              {cartItems.map((item) => <div key={item.name} className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-sm"><div><p>{item.name}</p><p className="mt-1 text-xs text-white/45">{cart[item.name]} × KSh {item.price.toLocaleString("en-KE")}</p></div><p className="whitespace-nowrap text-[#e6bd7f]">KSh {(item.price * cart[item.name]).toLocaleString("en-KE")}</p></div>)}
              <div className="flex justify-between pt-2 text-lg"><span>Estimated subtotal</span><strong className="text-[#e6bd7f]">KSh {total.toLocaleString("en-KE")}</strong></div>
              <p className="text-[10px] leading-5 text-white/40">Delivery fees and final total are confirmed by the restaurant.</p>
            </div> : <p className="mt-5 text-sm leading-7 text-white/50">Your basket is empty. Add dishes from the menu to start an order.</p>}
          </div>
          <div className="space-y-4">
            <label className="block text-xs text-white/70">Your name<input value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Name for the order" className="mt-2 w-full border border-white/20 bg-white/5 px-3 py-3 text-sm text-white outline-none focus:border-[#d8a66b]" /></label>
            <label className="block text-xs text-white/70">Order preference<select value={orderType} onChange={(event) => setOrderType(event.target.value)} className="mt-2 w-full border border-white/20 bg-[#291b14] px-3 py-3 text-sm text-white outline-none focus:border-[#d8a66b]"><option>Pickup</option><option>Dine-in enquiry</option><option>Delivery enquiry</option></select></label>
            <label className="block text-xs text-white/70">Special instructions<textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} placeholder="Spice preference, allergies or other requests..." className="mt-2 w-full border border-white/20 bg-white/5 px-3 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#d8a66b]" /></label>
            <button disabled={!totalCount} onClick={checkout} className="w-full bg-[#b67843] px-6 py-4 text-xs font-semibold tracking-[0.16em] text-white transition hover:bg-[#92582f] disabled:cursor-not-allowed disabled:opacity-40">SEND ORDER VIA WHATSAPP · {totalCount} ITEM{totalCount === 1 ? "" : "S"}</button>
            <p className="text-[10px] leading-5 text-white/40">This demonstration sends the selected items to Gojo via WhatsApp for confirmation. It does not take payment or confirm orders automatically. Delivery availability is not guaranteed; the supplied Uber Eats listing showed delivery unavailable.</p>
          </div>
        </div>
        <p className="mt-8 text-center text-[10px] leading-6 text-white/35">Prices and descriptions are reproduced from the Uber Eats information supplied. Please confirm current menu, availability and prices with Gojo before ordering.</p>
      </div>
    </section>
  );
}
