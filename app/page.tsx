import MenuOrder from "./menu-order";

const phone = "254759697035";
const whatsapp = "https://wa.me/" + phone + "?text=" + encodeURIComponent("Hello Gojo, I would like to enquire about a table.");

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5efe4] text-[#291b14]">
      <div className="bg-[#291b14] px-4 py-2 text-center text-[10px] tracking-[0.22em] text-[#e4c58e] sm:text-xs">
        GOJO ETHIOPIAN TRADITIONAL RESTAURANT · GIGIRI, NAIROBI
      </div>
      <header className="sticky top-0 z-50 border-b border-[#dfd2bf] bg-[#f5efe4]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <a href="#" aria-label="Gojo home" className="shrink-0">
            <span className="block font-serif text-3xl font-bold tracking-[0.18em]">GOJO<span className="text-[#a65c32]">.</span></span>
            <span className="block text-[8px] tracking-[0.36em]">ETHIOPIAN TRADITION</span>
          </a>
          <div className="hidden items-center gap-6 text-[10px] font-medium tracking-[0.14em] lg:flex">
            <a href="#story" className="hover:text-[#a65c32]">OUR STORY</a>
            <a href="#menu" className="hover:text-[#a65c32]">FULL MENU</a>
            <a href="#culture" className="hover:text-[#a65c32]">CULTURE</a>
            <a href="#reviews" className="hover:text-[#a65c32]">GUEST REVIEWS</a>
            <a href="#visit" className="hover:text-[#a65c32]">FIND US</a>
          </div>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="bg-[#9b572e] px-4 py-3 text-[10px] font-semibold tracking-[0.12em] text-white hover:bg-[#754021] sm:px-6">RESERVE / ENQUIRE</a>
        </nav>
      </header>

      <section className="relative flex min-h-[620px] items-center bg-cover bg-center px-6 py-24 sm:px-10 lg:min-h-[720px] lg:px-20"
        style={{ backgroundImage: "linear-gradient(90deg, rgba(24,15,10,.88), rgba(24,15,10,.48) 58%, rgba(24,15,10,.12)), url('https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2200&q=90')" }}>
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl text-white">
            <p className="mb-7 text-[10px] tracking-[0.34em] text-[#e7c18b] sm:text-xs">AUTHENTIC ETHIOPIAN FOOD · HOSPITALITY · CULTURE</p>
            <h1 className="font-serif text-6xl leading-[1.04] sm:text-7xl lg:text-8xl">Taste the<br />soul of<br /><span className="italic text-[#d8a66b]">Ethiopia.</span></h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-white/80 sm:text-lg">Discover traditional Ethiopian flavours, warm hospitality and cultural experiences at Gojo Ethiopian Traditional Restaurant in Gigiri, Nairobi.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#menu" className="inline-flex items-center justify-center rounded-full bg-[#b67843] px-8 py-[1.05rem] text-[10px] font-semibold tracking-[0.18em] text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#92582f] hover:shadow-[0_12px_28px_rgba(0,0,0,0.3)]">EXPLORE THE FULL MENU <span aria-hidden="true" className="ml-3 text-sm">↗</span></a>
              <a href="#culture" className="inline-flex items-center justify-center rounded-full border border-white/65 bg-white/[0.06] px-8 py-[1.05rem] text-[10px] tracking-[0.18em] text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#291b14]">DISCOVER GOJO <span aria-hidden="true" className="ml-3 text-sm">↗</span></a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 right-8 hidden text-[9px] tracking-[0.28em] text-white/70 md:block">THE GIGIRI COURTYARD · NAIROBI</div>
      </section>

      <section className="border-b border-[#dfd2bf] bg-[#eee4d5] px-6 py-9 sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 text-center md:grid-cols-4">
          <div><p className="font-serif text-4xl text-[#a65c32]">5.0 / 5</p><p className="mt-2 text-[10px] tracking-[0.16em] text-[#716457]">TRIPADVISOR</p><p className="mt-1 text-xs text-[#716457]">3 reviews · supplied listing</p></div>
          <div><p className="font-serif text-4xl text-[#a65c32]">4.2 / 5</p><p className="mt-2 text-[10px] tracking-[0.16em] text-[#716457]">UBER EATS</p><p className="mt-1 text-xs text-[#716457]">50 ratings · supplied listing</p></div>
          <div><p className="font-serif text-4xl text-[#a65c32]">9 AM</p><p className="mt-2 text-[10px] tracking-[0.16em] text-[#716457]">UBER EATS OPENING</p><p className="mt-1 text-xs text-[#716457]">Listed until 10 PM</p></div>
          <div><p className="font-serif text-4xl text-[#a65c32]">Lunch</p><p className="mt-2 text-[10px] tracking-[0.16em] text-[#716457]">AND DINNER</p><p className="mt-1 text-xs text-[#716457]">African · Ethiopian · Vegetarian</p></div>
        </div>
        <p className="mx-auto mt-5 max-w-7xl text-center text-[10px] text-[#8b7b6a]">Ratings and hours are reproduced from the supplied third-party listings and may change.</p>
      </section>

      <section id="story" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-20 lg:py-28">
        <div>
          <p className="text-[10px] tracking-[0.32em] text-[#a65c32]">WELCOME TO GOJO</p>
          <h2 className="mt-5 font-serif text-5xl leading-[1.12] sm:text-6xl">More than a meal.<br /><span className="italic text-[#a65c32]">A tradition.</span></h2>
          <p className="mt-7 max-w-xl text-sm leading-8 text-[#716457] sm:text-base">Gojo Ethiopian Traditional Restaurant welcomes guests to enjoy Ethiopian food, hospitality and the pleasure of sharing a meal. Located at The Gigiri Courtyard on Gigiri Lane, Nairobi.</p>
          <p className="mt-4 max-w-xl text-sm leading-8 text-[#716457] sm:text-base">Guest feedback supplied for this concept highlights authentic food, a relaxed atmosphere, live band entertainment and Ethiopian cultural dance.</p>
          <a href="#visit" className="mt-8 inline-flex border-b border-[#a65c32] pb-2 text-[10px] font-semibold tracking-[0.2em] text-[#754021]">PLAN YOUR VISIT →</a>
        </div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=85" alt="Food photography for Gojo website concept" className="h-[430px] w-full object-cover sm:h-[520px]" />
          <div className="absolute -bottom-5 -left-5 hidden border border-[#c7a16c] bg-[#f5efe4] px-7 py-5 sm:block"><p className="font-serif text-2xl italic">The taste of home</p><p className="mt-1 text-[9px] tracking-[0.2em] text-[#8a715d]">ETHIOPIAN HOSPITALITY</p></div>
        </div>
      </section>

      <MenuOrder />

      <section id="culture" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-20 lg:py-28">
        <div className="order-2 lg:order-1">
          <p className="text-[10px] tracking-[0.32em] text-[#a65c32]">FOOD · MUSIC · CULTURE</p>
          <h2 className="mt-5 font-serif text-5xl leading-[1.12] sm:text-6xl">A taste of Ethiopia.<br /><span className="italic text-[#a65c32]">A cultural moment.</span></h2>
          <p className="mt-7 text-sm leading-8 text-[#716457] sm:text-base">Guests reviewing Gojo on the supplied Tripadvisor listing mention Ethiopian cultural dance and live band entertainment. Contact the restaurant to ask about upcoming performances and event schedules.</p>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-8 inline-flex border-b border-[#a65c32] pb-2 text-[10px] font-semibold tracking-[0.2em] text-[#754021]">ASK ABOUT LIVE ENTERTAINMENT →</a>
        </div>
        <div className="order-1 overflow-hidden lg:order-2"><img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85" alt="Live music atmosphere, illustrative photograph" className="h-[380px] w-full object-cover sm:h-[470px]" /></div>
      </section>

      <section id="reviews" className="bg-[#eee4d5] px-6 py-20 sm:px-10 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center"><p className="text-[10px] tracking-[0.34em] text-[#a65c32]">KIND WORDS FROM GUESTS</p><h2 className="mt-5 font-serif text-5xl sm:text-6xl">The Gojo experience</h2><p className="mt-5 text-sm text-[#716457]">Guest feedback paraphrased from the supplied Tripadvisor review excerpts.</p></div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <article className="bg-[#f8f3eb] p-8"><p className="text-sm tracking-widest text-[#a65c32]">★★★★★</p><h3 className="mt-5 font-serif text-2xl">Authentic flavours</h3><p className="mt-3 text-sm leading-7 text-[#716457]">A guest described the Ethiopian food as delicious and authentic.</p><p className="mt-6 text-[10px] tracking-[0.16em] text-[#8b7b6a]">GUEST REVIEW · AUGUST 2026</p></article>
            <article className="bg-[#f8f3eb] p-8"><p className="text-sm tracking-widest text-[#a65c32]">★★★★★</p><h3 className="mt-5 font-serif text-2xl">A lively evening</h3><p className="mt-3 text-sm leading-7 text-[#716457]">A couple highlighted the authentic food, live band and enjoyable atmosphere.</p><p className="mt-6 text-[10px] tracking-[0.16em] text-[#8b7b6a]">GUEST REVIEW · JULY 2026</p></article>
            <article className="bg-[#f8f3eb] p-8"><p className="text-sm tracking-widest text-[#a65c32]">★★★★★</p><h3 className="mt-5 font-serif text-2xl">Culture and dance</h3><p className="mt-3 text-sm leading-7 text-[#716457]">A guest recommended the Ethiopian cultural dance experience.</p><p className="mt-6 text-[10px] tracking-[0.16em] text-[#8b7b6a]">GUEST REVIEW · JULY 2026</p></article>
          </div>
          <p className="mt-7 text-center text-[10px] text-[#8b7b6a]">These are paraphrases, not direct quotations or independently verified endorsements.</p>
        </div>
      </section>

      <section className="bg-[#a65c32] px-6 py-20 text-center text-white sm:px-10 lg:py-24">
        <p className="text-[10px] tracking-[0.34em]">YOUR TABLE IS WAITING</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">Come experience the warmth of Gojo.</h2>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-9 inline-flex bg-[#291b14] px-9 py-5 text-[10px] font-semibold tracking-[0.2em] text-white hover:bg-[#160f0b]">ENQUIRE ON WHATSAPP</a>
      </section>

      <footer id="visit" className="bg-[#211711] px-6 py-16 text-[#f5efe4] sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div><h2 className="font-serif text-4xl tracking-[0.18em]">GOJO.</h2><p className="mt-4 max-w-xs text-sm leading-7 text-white/45">A taste of Ethiopia. A home away from home.</p></div>
          <div><h3 className="mb-4 text-[10px] tracking-[0.24em] text-[#d8a66b]">FIND US</h3><p className="text-sm leading-7 text-white/60">The Gigiri Courtyard<br />Gigiri Lane, Nairobi 00100, Kenya</p><p className="mt-3 text-xs text-white/45">Uber Eats listing hours: 9:00 AM – 10:00 PM. Confirm current hours before visiting.</p><a href="https://www.google.com/maps/search/?api=1&query=The+Gigiri+Courtyard+Gigiri+Lane+Nairobi+Kenya" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-[#d8a66b]">GET DIRECTIONS →</a></div>
          <div><h3 className="mb-4 text-[10px] tracking-[0.24em] text-[#d8a66b]">GET IN TOUCH</h3><p className="text-sm text-white/60">+254 759 697035</p><a href={whatsapp} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-[#d8a66b]">WhatsApp Gojo →</a><p className="mt-3 text-sm text-white/60">gojoethiopiandishes.co.ke</p><p className="mt-3 text-xs text-white/45">African · Ethiopian · Vegetarian</p></div>
        </div>
        <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-7 text-center text-[10px] tracking-[0.12em] text-white/35">© 2026 GOJO · WEBSITE CONCEPT DEMONSTRATION</div>
      </footer>
    </main>
  );
}
