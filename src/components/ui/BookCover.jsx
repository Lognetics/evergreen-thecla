// CSS 3D book-cover mockup. Renders a realistic-looking book (spine, pages edge,
// shadow) branded per product type. Used as the "image" for each product.
const gradients = {
  Book: "linear-gradient(145deg,#0B5A42,#3BCF8E)",
  "E-book": "linear-gradient(145deg,#0F7A5A,#3BCF8E)",
  Workbook: "linear-gradient(145deg,#0B5A42,#D9B65D)",
  Journal: "linear-gradient(145deg,#D9B65D,#0F7A5A)",
  Resource: "linear-gradient(145deg,#3BCF8E,#0B5A42)",
};

// Pass `image` to wrap a real cover artwork in the 3D mockup; without it a
// branded gradient cover is generated from `title` / `type`.
const widths = { sm: 120, md: 150, lg: 180, xl: 230, "2xl": 290 };

export default function BookCover({ title, type = "Book", size = "md", image, className = "" }) {
  const w = widths[size] || widths.md;
  const h = w * (image ? 1.412 : 1.42);
  const bg = gradients[type] || gradients.Book;

  return (
    <div
      className={`group/book [perspective:1100px] ${className}`}
      style={{ width: w, height: h }}
    >
      <div className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] [transform:rotateY(-22deg)] group-hover/book:[transform:rotateY(-8deg)]">
        {/* pages edge (right) */}
        <div
          className="absolute right-0 top-1 bottom-1 rounded-r-sm bg-gradient-to-l from-white via-[#efeee7] to-[#d8d7cf]"
          style={{ width: 12, transform: "translateZ(-6px) translateX(6px)" }}
        />
        {/* spine */}
        <div
          className="absolute left-0 top-0 h-full rounded-l-sm"
          style={{
            width: 16,
            background: "linear-gradient(90deg,rgba(0,0,0,0.45),rgba(0,0,0,0.1))",
            transform: "rotateY(78deg) translateZ(-8px) translateX(-8px)",
            transformOrigin: "left",
          }}
        />
        {image ? (
          <div className="relative h-full w-full overflow-hidden rounded-sm rounded-l-[3px] bg-white shadow-[18px_24px_50px_-20px_rgba(10,10,10,0.75)]">
            <img
              src={image}
              alt={`${title} — book cover`}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <span
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(105deg,rgba(255,255,255,0.22) 0%,rgba(255,255,255,0) 32%)",
              }}
            />
            <span className="pointer-events-none absolute left-[7px] top-0 h-full w-px bg-black/15" />
            <span className="pointer-events-none absolute inset-0 rounded-sm ring-1 ring-inset ring-black/10" />
          </div>
        ) : (
        <div
          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-sm rounded-l-[3px] p-4 text-white shadow-[14px_18px_40px_-18px_rgba(10,10,10,0.7)]"
          style={{ background: bg }}
        >
          {/* sheen */}
          <span
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg,rgba(255,255,255,0.28) 0%,rgba(255,255,255,0) 38%)",
            }}
          />
          {/* spine highlight line */}
          <span className="pointer-events-none absolute left-2 top-0 h-full w-px bg-white/25" />

          <div className="relative flex items-center justify-between">
            <span className="font-accent text-[8px] font-bold uppercase tracking-[0.18em] text-white/80">
              {type}
            </span>
            <span className="font-display text-xs font-bold text-gold">✦</span>
          </div>

          <div className="relative">
            <span className="block h-px w-8 bg-white/40" />
            <h4 className="mt-2 font-display text-base font-bold leading-tight text-white">
              {title}
            </h4>
          </div>

          <div className="relative font-accent text-[8px] uppercase tracking-[0.18em] text-white/75">
            Evergreen Thecla
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
