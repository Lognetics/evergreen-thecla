import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Check,
  Download,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Reveal, { Stagger, StaggerItem } from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import CTABand from "../components/ui/CTABand";
import BookCover from "../components/ui/BookCover";
import { books } from "../data/content";
import { portraits } from "../data/images";

const benefits = [
  "Written from real experience, not theory",
  "Practical exercises you can use today",
  "Designed for growth at your own pace",
  "Rooted in confidence, faith and purpose",
];

const assurances = [
  { icon: Download, label: "Instant PDF download" },
  { icon: ShieldCheck, label: "Secure checkout on Selar" },
  { icon: Smartphone, label: "Read on any device" },
];

const steps = [
  {
    icon: BookOpen,
    title: "Choose your book",
    text: "Pick the title that speaks to the season you’re in right now.",
  },
  {
    icon: ShieldCheck,
    title: "Check out securely",
    text: "Pay safely through Selar’s secure checkout — it only takes a moment.",
  },
  {
    icon: Download,
    title: "Start reading instantly",
    text: "Your eBook (PDF) is delivered straight after payment — read it on any device.",
  },
];

const scrollToBook = (slug) =>
  document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });

// External purchase link — every book is sold through its Selar product page.
function BuyButton({ book, className = "btn-primary", children }) {
  return (
    <a
      href={book.buyUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buy ${book.title} on Selar (opens in a new tab)`}
      className={className}
    >
      {children || (
        <>
          <ShoppingBag size={16} /> Buy Now <ArrowUpRight size={15} />
        </>
      )}
    </a>
  );
}

function Price({ book, light = false, size = "md" }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
      <span
        className={`font-display font-bold ${size === "lg" ? "text-4xl" : "text-2xl"} ${
          light ? "text-gold" : "text-gradient"
        }`}
      >
        {book.price}
      </span>
      {book.compareAt && (
        <span className={`text-sm line-through ${light ? "text-white/45" : "text-ink/40"}`}>
          {book.compareAt}
        </span>
      )}
    </div>
  );
}

export default function Books() {
  return (
    <>
      <PageHero
        eyebrow="Books by Evergreen Thecla"
        title="Books for your becoming"
        subtitle="Three practical, faith-rooted guides to help you build confidence, discover who you are and take the first courageous step — at your own pace."
        image={portraits.feature}
        imageAlt="Thecla A. Orakwe"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => scrollToBook("collection")} className="btn-gold">
            Browse the Books <ArrowDown size={16} />
          </button>
        </div>
      </PageHero>

      {/* assurance strip */}
      <div className="border-b border-ink/5 bg-white">
        <div className="container-px flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-4">
          {assurances.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="flex items-center gap-2 font-accent text-xs font-semibold uppercase tracking-wider text-ink/60"
            >
              <Icon size={16} className="text-brand" /> {label}
            </span>
          ))}
        </div>
      </div>

      {/* The collection — quick overview + buy */}
      <section id="collection" className="scroll-mt-24 bg-cream py-20 sm:py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="The Collection"
            title="Choose where your journey begins"
            intro="Every book comes with guided reflections and practical exercises to turn inspiration into intentional action."
          />
          <Stagger className="mt-14 grid gap-7 md:grid-cols-3">
            {books.map((b) => (
              <StaggerItem key={b.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white card-elevate">
                  <div className="relative flex justify-center overflow-hidden bg-gradient-to-br from-sage via-white to-sage/60 px-6 pb-9 pt-11">
                    <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-accent text-[10px] font-bold uppercase tracking-wider text-ink">
                      {b.tag}
                    </span>
                    <div className="transition-transform duration-500 group-hover:-translate-y-1.5">
                      <BookCover title={b.title} image={b.cover} size="lg" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-xl text-ink">{b.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{b.subtitle}</p>
                    <div className="mt-5">
                      <Price book={b} />
                    </div>
                    <div className="mt-5 flex flex-col gap-2.5">
                      <BuyButton book={b} className="btn-primary w-full" />
                      <button
                        onClick={() => scrollToBook(b.slug)}
                        className="rounded-full px-4 py-2 font-accent text-xs font-semibold uppercase tracking-wider text-brand transition hover:text-brand-deep"
                      >
                        See what’s inside
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Deep dive — one section per book */}
      {books.map((b, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={b.slug}
            id={b.slug}
            className={`scroll-mt-20 py-20 sm:py-24 ${flip ? "bg-sage/40" : "bg-white"}`}
          >
            <div
              className={`container-px grid items-center gap-12 lg:gap-16 ${
                flip ? "lg:grid-cols-[1.2fr_0.8fr]" : "lg:grid-cols-[0.8fr_1.2fr]"
              }`}
            >
              <Reveal
                dir={flip ? "right" : "left"}
                className={`relative flex justify-center ${flip ? "lg:order-2" : ""}`}
              >
                <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-light/25 blur-3xl" />
                <div className="relative">
                  <div className="sm:hidden">
                    <BookCover title={b.title} image={b.cover} size="xl" />
                  </div>
                  <div className="hidden sm:block">
                    <BookCover title={b.title} image={b.cover} size="2xl" />
                  </div>
                  <span className="absolute -bottom-6 left-1/2 h-6 w-3/4 -translate-x-1/2 rounded-full bg-ink/20 blur-xl" />
                </div>
              </Reveal>

              <Reveal dir="up">
                <span className="eyebrow">
                  Book {String(i + 1).padStart(2, "0")} · {b.theme}
                </span>
                <h2 className="mt-3 text-3xl leading-tight text-ink sm:text-4xl">{b.title}</h2>
                <p className="mt-2 font-accent text-sm font-semibold text-brand-deep sm:text-base">
                  {b.subtitle}
                </p>

                <blockquote className="mt-6 border-l-2 border-gold pl-5 font-display text-lg italic leading-relaxed text-ink/80">
                  {b.hook}
                </blockquote>
                <p className="mt-5 leading-relaxed text-ink/65">{b.text}</p>

                <h3 className="mt-8 font-accent text-xs font-bold uppercase tracking-[0.2em] text-ink/50">
                  What you’ll discover inside
                </h3>
                <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {b.discover.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-ink/75">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-gradient text-white">
                        <Check size={12} />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {b.inside.map((x) => (
                    <span
                      key={x}
                      className="flex items-center gap-1.5 rounded-full border border-brand/15 bg-white px-3 py-1.5 font-accent text-[11px] font-semibold text-brand-deep"
                    >
                      <Sparkles size={11} className="text-gold" /> {x}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-5 rounded-3xl border border-ink/5 bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <Price book={b} size="lg" />
                    <p className="mt-1.5 font-accent text-[11px] uppercase tracking-wider text-ink/45">
                      {b.meta.join(" · ")} · Instant download
                    </p>
                  </div>
                  <BuyButton book={b} className="btn-primary shrink-0">
                    <ShoppingBag size={16} /> Get Your Copy <ArrowUpRight size={15} />
                  </BuyButton>
                </div>
                <p className="mt-4 font-display text-base italic text-brand-deep">{b.closing}</p>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* How it works */}
      <section className="relative overflow-hidden bg-dark-emerald py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute -right-16 top-0 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
        <div className="container-px relative">
          <SectionHeading
            light
            gold
            eyebrow="How It Works"
            title="From checkout to chapter one in minutes"
          />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <StaggerItem key={title}>
                <div className="glass h-full rounded-3xl p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-gradient text-white">
                      <Icon size={22} />
                    </span>
                    <span className="font-display text-3xl font-bold text-white/15">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* A note from Thecla */}
      <section className="bg-white py-24">
        <div className="container-px grid items-center gap-14 lg:grid-cols-2">
          <Reveal dir="left" className="relative">
            <div className="absolute -left-4 -top-4 h-40 w-40 rounded-3xl bg-sage" />
            <div className="relative overflow-hidden rounded-3xl shadow-card">
              <img
                src={portraits.about}
                alt="Thecla A. Orakwe"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="A Note From Thecla"
              title="Books born from a real journey"
            />
            <Reveal dir="up" delay={0.1}>
              <p className="mt-6 leading-relaxed text-ink/65">
                Every book here is drawn from my own journey of finding my voice and
                learning to stand boldly in who I am. These aren’t abstract theories —
                they’re the practical tools I wish I’d had earlier.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-ink/75">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-gradient text-white">
                      <Sparkles size={11} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <button onClick={() => scrollToBook("collection")} className="btn-outline-dark mt-8">
                Choose Your Book
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title={
          <>
            Invest in your confidence.
            <br className="hidden sm:block" /> Invest in your becoming.
          </>
        }
        lines={["Read the books.", "Do the work.", "Become, unapologetically."]}
        buttonLabel="Take the 30-Day Challenge"
        buttonTo="/challenge"
      />
    </>
  );
}
