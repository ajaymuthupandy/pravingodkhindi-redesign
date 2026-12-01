"use client";

import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Award,
  Camera,
  ChevronLeft,
  ChevronRight,
  Download,
  Film,
  Globe2,
  GraduationCap,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  Music2,
  Phone,
  Play,
  Wind,
  X,
} from "lucide-react";
import { FormEvent, ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Youtube = Play;
const Instagram = Camera;
const Facebook = MessageCircle;
const Twitter = AtSign;

const navigation = [
  ["Home", "home"],
  ["Biography", "biography"],
  ["Music Classes", "classes"],
  ["Gallery", "gallery"],
  ["Contact", "contact"],
];

const milestones = [
  {
    icon: Wind,
    title: "Circular breathing",
    text: "The first Indian to introduce this technique to Hindustani classical music.",
  },
  {
    icon: Music2,
    title: "God’s Bansi",
    text: "The first Indian flautist to perform ragas on the eight-foot contrabass flute.",
  },
  {
    icon: Film,
    title: "Two National Awards",
    text: "Honoured as co-producer of the Kannada films Beru and Vimukthi.",
  },
  {
    icon: Award,
    title: "A Top Artiste",
    text: "The first South Indian Hindustani Bansuri artiste graded A Top in 2013.",
  },
  {
    icon: Globe2,
    title: "World Flute Festival",
    text: "Represented India and the Bansuri on the international stage in Mendoza, Argentina.",
  },
  {
    icon: GraduationCap,
    title: "Honorary Doctorate",
    text: "Conferred by Tumkur University in 2022 for his contribution to music.",
  },
];

const classLevels = [
  {
    name: "Beginner",
    title: "Build a beautiful foundation.",
    text: "Learn correct posture, fingering, breath control, simple ragas and essential theory in guided group sessions.",
    points: ["Basic fingering", "Breath control", "Simple ragas", "Basic theory"],
  },
  {
    name: "Intermediate",
    title: "Move from technique to expression.",
    text: "Develop advanced techniques while exploring complex ragas, compositions and confident performance skills.",
    points: ["Advanced techniques", "Complex ragas", "Compositions", "Performance skills"],
  },
  {
    name: "Advanced",
    title: "Refine your own musical voice.",
    text: "Receive personal guidance in professional technique, raga and taal, composition and performance mastery.",
    points: ["One-to-one guidance", "Raga and taal", "Composition", "Performance mastery"],
  },
  {
    name: "Online",
    title: "Learn from anywhere in the world.",
    text: "Join live video sessions with recorded lessons, personal feedback and flexible timings.",
    points: ["Live video sessions", "Recorded lessons", "Personal feedback", "Flexible timing"],
  },
];

const gallery = [
  "/images/gallery-1.webp",
  "/images/gallery-2.webp",
  "/images/gallery-3.webp",
  "/images/gallery-4.webp",
  "/images/gallery-5.webp",
  "/images/gallery-6.webp",
  "/images/gallery-7.webp",
  "/images/gallery-8.webp",
];

function MaskedHeading({ id, className, children, hero = false }: { id: string; className?: string; children: ReactNode; hero?: boolean }) {
  const classes = className ? `mask-heading ${className}` : "mask-heading";
  if (hero) return <h1 id={id} className={classes}>{children}</h1>;
  return <h2 id={id} className={classes}>{children}</h2>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = navigation
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Pravin Godkhindi, home" onClick={() => setOpen(false)}>
        <Image src="/images/logo.png" width={1153} height={281} alt="Pravin Godkhindi" priority />
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigation.map(([label, id]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
            {label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="mailto:pravingodkhindi@gmail.com?subject=Concert%20booking">
        Book a concert <ArrowUpRight size={17} />
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {label} <ArrowUpRight size={20} />
              </a>
            ))}
            <a href="mailto:pravingodkhindi@gmail.com?subject=Concert%20booking" onClick={() => setOpen(false)}>
              Book a concert <ArrowUpRight size={20} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function BansuriSculpture() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scene.current;
    const hero = element?.closest<HTMLElement>("#home");
    const interactive = element?.querySelector<HTMLElement>(".flute-interactive");
    if (!element || !hero || !interactive || !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const rotateX = gsap.quickTo(interactive, "rotationX", { duration: 0.55, ease: "power3.out" });
    const rotateY = gsap.quickTo(interactive, "rotationY", { duration: 0.55, ease: "power3.out" });
    const shiftX = gsap.quickTo(interactive, "x", { duration: 0.65, ease: "power3.out" });
    const shiftY = gsap.quickTo(interactive, "y", { duration: 0.65, ease: "power3.out" });
    const move = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      rotateX(-y * 12);
      rotateY(x * 20);
      shiftX(x * 12);
      shiftY(y * 10);
      element.style.setProperty("--flute-glint", `${50 + x * 55}%`);
    };
    const reset = () => {
      rotateX(0);
      rotateY(0);
      shiftX(0);
      shiftY(0);
      element.style.setProperty("--flute-glint", "50%");
    };

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      gsap.killTweensOf(interactive);
    };
  }, []);

  return (
    <div className="flute-scene" ref={scene} aria-hidden="true">
      <div className="flute-halo" />
      <div className="flute-interactive">
        <div className="flute-model">
          <span className="flute-sheen" />
          <span className="flute-mouth-hole" />
          {Array.from({ length: 6 }).map((_, index) => (
            <span className="flute-hole" key={index} style={{ left: `${36 + index * 8.5}%` }} />
          ))}
          <span className="flute-node node-one" />
          <span className="flute-node node-two" />
          <span className="flute-node node-three" />
          <span className="flute-thread thread-one" />
          <span className="flute-thread thread-two" />
          <span className="flute-end flute-end-left" />
          <span className="flute-end flute-end-right" />
        </div>
      </div>
    </div>
  );
}

function VideoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop" role="presentation" onMouseDown={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="video-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Pravin Godkhindi performance"
            onMouseDown={(event) => event.stopPropagation()}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, clipPath: "inset(12% 8%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0%)" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: "inset(12% 8%)" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <button className="modal-close" type="button" onClick={onClose} aria-label="Close video" autoFocus><X /></button>
            <iframe
              src="https://www.youtube.com/embed/o-3wFe09uq0?autoplay=1&start=39&rel=0"
              title="Pravin Godkhindi live Bansuri performance"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function GalleryLightbox({ index, onChange, onClose }: { index: number | null; onChange: (index: number) => void; onClose: () => void }) {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (index === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((index + 1) % gallery.length);
      if (event.key === "ArrowLeft") onChange((index - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, onChange, onClose]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div className="modal-backdrop gallery-backdrop" role="presentation" onMouseDown={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Performance gallery"
            onMouseDown={(event) => event.stopPropagation()}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, clipPath: "inset(8% 6%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0%)" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: "inset(8% 6%)" }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            <button className="modal-close" type="button" onClick={onClose} aria-label="Close gallery" autoFocus><X /></button>
            <motion.img
              key={gallery[index]}
              src={gallery[index]}
              alt={`Pravin Godkhindi performance photograph ${index + 1}`}
              width={1600}
              height={1100}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, clipPath: "inset(0 12% 0 12%)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0% 0 0%)" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
            <button className="lightbox-arrow previous" type="button" onClick={() => onChange((index - 1 + gallery.length) % gallery.length)} aria-label="Previous photograph"><ChevronLeft /></button>
            <button className="lightbox-arrow next" type="button" onClick={() => onChange((index + 1) % gallery.length)} aria-label="Next photograph"><ChevronRight /></button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ContactForm() {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    window.location.href = `mailto:pravingodkhindi@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>Name<input name="name" type="text" autoComplete="name" required placeholder="Your name" /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required placeholder="Your email" /></label>
      </div>
      <label>Message<textarea name="message" required placeholder="Concert, collaboration, workshop or classes" rows={2} /></label>
      <button className="button button-dark" type="submit">Send an enquiry <ArrowRight size={18} /></button>
    </form>
  );
}

export function SiteExperience() {
  const root = useRef<HTMLDivElement>(null);
  const footer = useRef<HTMLElement>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [classIndex, setClassIndex] = useState(0);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".hero-reveal", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: "power3.out" });
        gsap.fromTo(".hero-media", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power3.inOut" });
        gsap.fromTo(".hero-photo", { scale: 1.07 }, { scale: 1, duration: 1.4, ease: "power2.out" });
        gsap.utils.toArray<HTMLElement>(".mask-heading").forEach((element) => {
          gsap.fromTo(
            element,
            { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" },
            { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.72, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 96%", once: true } },
          );
        });
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
          gsap.fromTo(
            element,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.65, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } },
          );
        });
        gsap.utils.toArray<HTMLElement>(".bio-image-wrap, .class-image, .gallery-item, .contact-form").forEach((element) => {
          gsap.fromTo(
            element,
            { clipPath: "inset(0 0 100% 0)" },
            { clipPath: "inset(0 0 0% 0)", duration: 0.85, ease: "power3.inOut", scrollTrigger: { trigger: element, start: "top 90%", once: true } },
          );
        });
        gsap.fromTo(
          ".milestone-card-inner",
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 0.7, stagger: 0.09, ease: "power3.inOut", scrollTrigger: { trigger: ".milestone-grid", start: "top 86%", once: true } },
        );
        gsap.fromTo(
          ".performance-photo",
          { clipPath: "inset(0 0 0 100%)" },
          { clipPath: "inset(0 0 0 0%)", duration: 1, ease: "power3.inOut", scrollTrigger: { trigger: "#performance", start: "top 82%", once: true } },
        );
        media.add("(min-width: 900px)", () => {
          gsap.utils.toArray<HTMLElement>(".parallax").forEach((element) => {
            gsap.fromTo(element, { yPercent: -3 }, { yPercent: 3, ease: "none", scrollTrigger: { trigger: element.closest("section"), start: "top bottom", end: "bottom top", scrub: 0.6 } });
          });
          gsap.to(".flute-scene", {
            yPercent: 10,
            ease: "none",
            scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.7 },
          });
          gsap.to(".hero-copy", {
            yPercent: 9,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.6 },
          });
        });
      });
    }, root);

    const tiltCleanups: Array<() => void> = [];
    if (window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
      root.current?.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
        const move = (event: PointerEvent) => {
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          gsap.to(card, { rotateX: -y * 7, rotateY: x * 7, transformPerspective: 900, duration: 0.3, ease: "power2.out" });
        };
        const leave = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.45, ease: "power3.out" });
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        tiltCleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        });
      });
    }

    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      tiltCleanups.forEach((cleanup) => cleanup());
      media.revert();
      context.revert();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const restoreHash = () => {
      if (cancelled || !window.location.hash) return;
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (!target) return;
      const headerHeight = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: "instant" });
    };
    const frame = window.requestAnimationFrame(restoreHash);
    document.fonts.ready.then(restoreHash);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!footer.current) return;
    const update = () => document.documentElement.style.setProperty("--footer-h", `${footer.current?.offsetHeight ?? 190}px`);
    const observer = new ResizeObserver(update);
    observer.observe(footer.current);
    update();
    return () => observer.disconnect();
  }, []);

  const reduceMotion = useReducedMotion();
  const currentClass = classLevels[classIndex];

  return (
    <div ref={root}>
      <Header />
      <main>
        <section id="home" className="frame hero" aria-labelledby="hero-title">
          <div className="hero-media">
            <Image className="hero-photo" src="/images/hero.webp" alt="Pandit Dr. Pravin Godkhindi playing the Bansuri" fill priority sizes="(max-width: 640px) 1200px, 120vw" />
          </div>
          <div className="hero-shade" />
          <div className="hero-content shell">
            <div className="hero-copy">
              <MaskedHeading id="hero-title" hero>Pravin<br /><span>Godkhindi</span></MaskedHeading>
              <BansuriSculpture />
              <p className="hero-reveal">Renowned for redefining the voice of the Bansuri.</p>
              <div className="hero-actions hero-reveal">
                <button className="button button-red" type="button" onClick={() => setVideoOpen(true)}><Play size={17} fill="currentColor" /> Watch performance</button>
                <a className="text-link light" href="#biography">Discover his journey <ArrowRight size={19} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="biography" className="frame biography" aria-labelledby="biography-title">
          <div className="shell biography-grid">
            <div className="bio-image-wrap reveal">
              <Image className="parallax" src="/images/pravin-portrait.webp" alt="Pravin Godkhindi with his Bansuri" fill sizes="(max-width: 800px) 100vw, 40vw" />
              <a href="/docs/pravin-godkhindi-short-biography.pdf" target="_blank" rel="noreferrer" className="bio-download">Short biography <Download size={17} /></a>
            </div>
            <div className="bio-copy reveal">
              <MaskedHeading id="biography-title">A life dedicated<br />to the <em>Bansuri.</em></MaskedHeading>
              <p>Born into a musical family in Dharwad, Pravin began playing at three and gave his first public performance at six.</p>
              <p>A torchbearer of the Godkhindi Gharana, he blends Gayaki and Tantrakari traditions with bold, contemporary expression.</p>
              <div className="role-list" aria-label="Musical roles">
                <span>Flautist</span><span>Composer</span><span>Singer</span><span>Inventor</span><span>Author</span><span>Guru</span>
              </div>
              <div className="bio-actions">
                <a className="button button-dark" href="https://open.spotify.com/artist/5zsiGj3C1bfEBeWtq0ryPe" target="_blank" rel="noreferrer">Explore music <ArrowUpRight size={18} /></a>
                <a className="text-link" href="https://www.youtube.com/channel/UCcYWBTcNXgVPsvcc4qwZQag" target="_blank" rel="noreferrer">YouTube <Youtube size={20} /></a>
              </div>
            </div>
            <aside className="bio-notes reveal">
              <div><strong>Guided by masters</strong><p>Pt. Venkatesh Godkhindi<br />Vidwan Anoor Ananth Krishna Sharma</p></div>
              <div><strong>Tradition meets intellect</strong><p>B.E. in Electrical &amp; Electronics Engineering with distinction.</p></div>
              <div className="bio-stats"><span><b>25+</b>Years of excellence</span><span><b>50+</b>Compositions</span><span><b>100+</b>Performances</span></div>
            </aside>
          </div>
        </section>

        <section id="milestones" className="frame milestones" aria-labelledby="milestones-title">
          <div className="shell milestones-inner">
            <div className="milestones-heading reveal">
              <MaskedHeading id="milestones-title">A legacy of<br /><em>firsts.</em></MaskedHeading>
              <p>Celebrating excellence, innovation and a musical voice without boundaries.</p>
            </div>
            <div className="milestone-grid">
              {milestones.map(({ icon: Icon, title, text }) => (
                <article className="milestone-card reveal" key={title}>
                  <div className="milestone-card-inner" data-tilt>
                    <Icon size={25} strokeWidth={1.4} />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="performance" className="frame performance" aria-labelledby="performance-title">
          <Image className="performance-photo parallax" src="/images/gallery-2.webp" alt="Pravin Godkhindi performing live" fill sizes="(max-width: 640px) 1200px, 120vw" />
          <div className="performance-shade" />
          <div className="shell performance-content">
            <MaskedHeading id="performance-title">Every breath.<br />Every note.<br /><em>A timeless tale.</em></MaskedHeading>
            <div className="performance-action reveal">
              <button className="play-disc" type="button" onClick={() => setVideoOpen(true)} aria-label="Watch Pravin Godkhindi in performance"><Play fill="currentColor" /></button>
              <div><strong>Experience the Bansuri live</strong><span>Watch a selected performance</span></div>
            </div>
          </div>
        </section>

        <section id="classes" className="frame classes" aria-labelledby="classes-title">
          <div className="shell classes-grid">
            <div className="classes-intro reveal">
              <MaskedHeading id="classes-title">Learn the<br /><em>Bansuri.</em></MaskedHeading>
              <p>Traditional learning, personal guidance and modern online sessions with the Sanjog Bansuri Mahavidyalaya.</p>
              <div className="class-image">
                <Image src="/images/classes.webp" alt="Bansuri playing technique" fill sizes="(max-width: 800px) 100vw, 50vw" />
              </div>
            </div>
            <div className="class-selector reveal">
              <div className="class-tabs" role="tablist" aria-label="Class levels">
                {classLevels.map((level, index) => (
                  <button key={level.name} type="button" role="tab" id={`class-tab-${index}`} aria-selected={classIndex === index} aria-controls="class-panel" onClick={() => setClassIndex(index)}>{level.name}</button>
                ))}
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  className="class-panel"
                  id="class-panel"
                  role="tabpanel"
                  aria-labelledby={`class-tab-${classIndex}`}
                  key={currentClass.name}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 16, clipPath: "inset(0 0 0 100%)" }}
                  animate={{ opacity: 1, x: 0, clipPath: "inset(0 0 0 0%)" }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -12, clipPath: "inset(0 100% 0 0)" }}
                  transition={{ duration: 0.32, ease: "easeOut" }}
                >
                  <strong className="class-title">{currentClass.title}</strong>
                  <p>{currentClass.text}</p>
                  <ul>{currentClass.points.map((point) => <li key={point}><Music2 size={16} />{point}</li>)}</ul>
                  <a className="button button-red" href="tel:+918197646454">Ask about enrollment <ArrowUpRight size={18} /></a>
                </motion.div>
              </AnimatePresence>
              <div className="class-contacts">
                <a href="tel:+918197646454"><span>Srinidhi</span>+91 81976 46454</a>
                <a href="tel:+919900133489"><span>Sunil</span>+91 99001 33489</a>
                <a href="tel:+919845329954"><span>Sanjana</span>+91 98453 29954</a>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="frame gallery" aria-labelledby="gallery-title">
          <div className="shell gallery-inner">
            <div className="gallery-heading reveal">
              <MaskedHeading id="gallery-title">On stage.<br /><em>In the moment.</em></MaskedHeading>
              <p>Selected frames from performances and musical explorations.</p>
            </div>
            <div className="gallery-grid">
              {gallery.slice(0, 6).map((src, index) => (
                <button className={`gallery-item gallery-item-${index + 1} reveal`} key={src} type="button" onClick={() => setPhotoIndex(index)} aria-label={`Open performance photograph ${index + 1}`}>
                  <Image src={src} alt={`Pravin Godkhindi performance ${index + 1}`} fill sizes="(max-width: 700px) 100vw, 60vw" />
                  <span><Maximize2 size={20} /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="frame contact" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div className="contact-copy reveal">
              <MaskedHeading id="contact-title">Let the music<br /><em>bring us together.</em></MaskedHeading>
              <p>For concerts, collaborations, workshops and learning opportunities.</p>
              <div className="contact-services">
                <a href="mailto:pravingodkhindi@gmail.com?subject=Concert%20booking">Concert bookings <ArrowUpRight size={16} /></a>
                <a href="mailto:pravingodkhindi@gmail.com?subject=Musical%20collaboration">Collaborations <ArrowUpRight size={16} /></a>
                <a href="mailto:pravingodkhindi@gmail.com?subject=Bansuri%20workshop">Workshops <ArrowUpRight size={16} /></a>
                <a href="#classes">Bansuri classes <ArrowUpRight size={16} /></a>
              </div>
              <div className="contact-photo">
                <Image src="/images/gallery-1.webp" alt="Pravin Godkhindi performing with a Bansuri" fill sizes="45vw" />
              </div>
              <div className="contact-details">
                <a href="tel:+919900133489"><Phone size={19} /><span>Sunil — +91 99001 33489</span></a>
                <a href="mailto:pravingodkhindi@gmail.com"><Mail size={19} /><span>pravingodkhindi@gmail.com</span></a>
                <a href="https://maps.google.com/?q=212+Bansuri+6th+Main+Hosakerehalli+Bangalore+560085" target="_blank" rel="noreferrer"><MapPin size={19} /><span>Bansuri, Hosakerehalli, Bangalore 560085</span></a>
              </div>
            </div>
            <div className="reveal"><ContactForm /></div>
          </div>
        </section>
      </main>

      <footer className="site-footer" ref={footer}>
        <div className="shell footer-main">
          <a className="footer-brand" href="#home" aria-label="Back to home"><Image src="/images/logo.png" width={1153} height={281} alt="Pravin Godkhindi" /></a>
          <nav aria-label="Footer navigation">
            {navigation.slice(1).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className="social-links">
            <a href="https://www.instagram.com/pravingodkhindiofficial/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
            <a href="https://www.facebook.com/pravingodkhindiofficial" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
            <a href="https://www.youtube.com/channel/UCcYWBTcNXgVPsvcc4qwZQag" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube /></a>
            <a href="https://x.com/pravingodkhindi" target="_blank" rel="noreferrer" aria-label="X, formerly Twitter"><Twitter /></a>
          </div>
        </div>
        <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Pravin Godkhindi</span><span>Godkhindi Gharana · Bangalore</span></div>
      </footer>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
      <GalleryLightbox index={photoIndex} onChange={setPhotoIndex} onClose={() => setPhotoIndex(null)} />
    </div>
  );
}
