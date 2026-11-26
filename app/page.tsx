const dishes = [
  {
    name: "Ethiopian Sharing Platter",
    description:
      "A colourful selection of traditional favourites served on soft injera.",
    price: "Sample price · KSh 3,500",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Key Tibs",
    description:
      "A classic Ethiopian-style dish prepared with warming spices.",
    price: "Sample price · KSh 2,800",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Bozena Shiro",
    description:
      "A rich, comforting traditional speciality. Ask our team about today's preparation.",
    price: "Sample price · KSh 2,200",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
  },
];

const phone = "254759697035";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5efe4] text-[#291b14]">
      {/* DEMO NOTICE */}
      <div className="bg-[#291b14] px-4 py-2 text-center text-[10px] tracking-[0.22em] text-[#e4c58e] sm:text-xs">
        WEBSITE CONCEPT DEMONSTRATION · GIGIRI, NAIROBI
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#dfd2bf] bg-[#f5efe4]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <a href="#" aria-label="Gojo home" className="shrink-0">
            <span className="block font-serif text-3xl font-bold tracking-[0.18em]">
              GOJO<span className="text-[#a65c32]">.</span>
            </span>
            <span className="block text-[8px] tracking-[0.36em]">
              ETHIOPIAN TRADITION
            </span>
          </a>

          <div className="hidden items-center gap-7 text-[11px] font-medium tracking-[0.16em] lg:flex">
            <a className="transition hover:text-[#a65c32]" href="#story">OUR STORY</a>
            <a className="transition hover:text-[#a65c32]" href="#menu">OUR MENU</a>
            <a className="transition hover:text-[#a65c32]" href="#coffee">COFFEE</a>
            <a className="transition hover:text-[#a65c32]" href="#contact">CONTACT</a>
          </div>

          <a
            href={`https://wa.me/${phone}?text=${encodeURIComponent(
              "Hello Gojo, I would like to enquire about a table reservation."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="bg-[#9b572e] px-4 py-3 text-[10px] font-semibold tracking-[0.12em] text-white transition hover:bg-[#754021] sm:px-6"
          >
            RESERVE A TABLE
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        className="relative flex min-h-[620px] items-center bg-cover bg-center px-6 py-24 sm:px-10 lg:min-h-[720px] lg:px-20"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(24,15,10,.88) 0%, rgba(24,15,10,.58) 48%, rgba(24,15,10,.12) 100%), url('https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2200&q=90')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl text-white">
            <p className="mb-7 text-[10px] tracking-[0.34em] text-[#e7c18b] sm:text-xs">
              AN AUTHENTIC ETHIOPIAN EXPERIENCE
            </p>
            <h1 className="font-serif text-6xl leading-[1.04] sm:text-7xl lg:text-8xl">
              Taste the
              <br />
              soul of
              <br />
              <span className="italic text-[#d8a66b]">Ethiopia.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              Discover traditional flavours, warm hospitality and the joy of
              sharing a meal at Gojo Ethiopian Traditional Restaurant.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="bg-[#b67843] px-7 py-4 text-[10px] font-semibold tracking-[0.18em] text-white transition hover:bg-[#92582f]"
              >
                EXPLORE OUR MENU
              </a>
              <a
                href="#story"
                className="border border-white/60 px-7 py-4 text-[10px] tracking-[0.18em] text-white transition hover:bg-white hover:text-[#291b14]"
              >
                DISCOVER GOJO
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 right-8 hidden text-[9px] tracking-[0.28em] text-white/70 md:block">
          GIGIRI · NAIROBI · KENYA
        </div>
      </section>

      {/* INTRO / STORY */}
      <section id="story" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-20 lg:py-28">
        <div>
          <p className="text-[10px] tracking-[0.32em] text-[#a65c32]">
            WELCOME TO GOJO
          </p>
          <h2 className="mt-5 font-serif text-5xl leading-[1.12] sm:text-6xl">
            More than a meal.
            <br />
            <span className="italic text-[#a65c32]">A tradition.</span>
          </h2>
          <p className="mt-7 max-w-xl text-sm leading-8 text-[#716457] sm:text-base">
            Step into the world of Ethiopian hospitality. This concept website
            celebrates the flavours, culture and togetherness associated with
            traditional Ethiopian dining.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-8 text-[#716457] sm:text-base">
            From injera and richly seasoned dishes to the ritual of sharing
            coffee, every detail invites guests to slow down and enjoy the
            experience.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex border-b border-[#a65c32] pb-2 text-[10px] font-semibold tracking-[0.2em] text-[#754021]"
          >
            FIND GOJO <span className="ml-3">→</span>
          </a>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=85"
            alt="Food presentation inspiration for the Gojo website concept"
            className="h-[430px] w-full object-cover sm:h-[520px]"
          />
          <div className="absolute -bottom-5 -left-5 hidden border border-[#c7a16c] bg-[#f5efe4] px-7 py-5 sm:block">
            <p className="font-serif text-2xl italic">The taste of home</p>
            <p className="mt-1 text-[9px] tracking-[0.2em] text-[#8a715d]">
              ETHIOPIAN HOSPITALITY
            </p>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="bg-[#291b14] px-6 py-20 text-[#f5efe4] sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-[10px] tracking-[0.34em] text-[#d8a66b]">
              A TASTE OF ETHIOPIA
            </p>
            <h2 className="mt-5 font-serif text-5xl sm:text-6xl">
              Signature selections
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55">
              Explore a preview of dishes associated with the Gojo listing.
              Final descriptions and prices should be confirmed by the restaurant.
            </p>
          </div>

          <div className="mt-14 grid gap-9 md:grid-cols-3">
            {dishes.map((dish) => (
              <article key={dish.name} className="group">
                <div className="overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-6 font-serif text-2xl">{dish.name}</h3>
                <p className="mt-3 min-h-14 text-sm leading-7 text-white/55">
                  {dish.description}
                </p>
                <p className="mt-4 text-xs tracking-[0.12em] text-[#d8a66b]">
                  {dish.price}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-[10px] leading-6 text-white/35">
            DEMONSTRATION CONTENT · Sample prices and imagery are placeholders,
            not a confirmed restaurant menu.
          </p>
        </div>
      </section>

      {/* COFFEE */}
      <section id="coffee" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-20 lg:py-28">
        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=85"
          alt="Coffee being prepared"
          className="h-[380px] w-full object-cover sm:h-[470px]"
        />
        <div>
          <p className="text-[10px] tracking-[0.32em] text-[#a65c32]">
            A CULTURE OF HOSPITALITY
          </p>
          <h2 className="mt-5 font-serif text-5xl leading-[1.12] sm:text-6xl">
            The art of
            <br />
            <span className="italic text-[#a65c32]">Ethiopian coffee.</span>
          </h2>
          <p className="mt-7 text-sm leading-8 text-[#716457] sm:text-base">
            Coffee is an important part of Ethiopian culture and a reason to
            gather, talk and connect. This section introduces the traditional
            coffee experience as part of the Gojo website concept.
          </p>
          <a
            href={`https://wa.me/${phone}`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex border-b border-[#a65c32] pb-2 text-[10px] font-semibold tracking-[0.2em] text-[#754021]"
          >
            ENQUIRE ABOUT THE EXPERIENCE <span className="ml-3">→</span>
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#a65c32] px-6 py-20 text-center text-white sm:px-10 lg:py-24">
        <p className="text-[10px] tracking-[0.34em]">YOUR TABLE IS WAITING</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">
          Come experience the warmth of Gojo.
        </h2>
        <a
          href={`https://wa.me/${phone}?text=${encodeURIComponent(
            "Hello Gojo, I would like to enquire about a reservation."
          )}`}
          target="_blank"
          rel="noreferrer"
          className="mt-9 inline-flex bg-[#291b14] px-9 py-5 text-[10px] font-semibold tracking-[0.2em] text-white transition hover:bg-[#160f0b]"
        >
          ENQUIRE ON WHATSAPP
        </a>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#211711] px-6 py-16 text-[#f5efe4] sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="font-serif text-4xl tracking-[0.18em]">GOJO.</h2>
            <p className="mt-4 max-w-xs text-sm leading-7 text-white/45">
              A taste of Ethiopia. A home away from home.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-[10px] tracking-[0.24em] text-[#d8a66b]">
              FIND US
            </h3>
            <p className="text-sm leading-7 text-white/60">
              The Gigiri Courtyard
              <br />
              Gigiri, Nairobi, Kenya
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-[10px] tracking-[0.24em] text-[#d8a66b]">
              GET IN TOUCH
            </h3>
            <p className="text-sm text-white/60">+254 759 697035</p>
            <a
              href={`https://wa.me/${phone}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm text-[#d8a66b] hover:text-white"
            >
              WhatsApp Gojo →
            </a>
            <p className="mt-3 text-sm text-white/60">
              gojoethiopiandishes.co.ke
            </p>
          </div>
        </div>
        <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-7 text-center text-[10px] tracking-[0.12em] text-white/35">
          © 2026 GOJO · INDEPENDENT WEBSITE CONCEPT DEMONSTRATION
        </div>
      </footer>
    </main>
  );
}
