import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import {
    CalendarDays,
    Car,
    Check,
    CheckCircle2,
    ChevronDown,
    Clock,
    CreditCard,
    Droplets,
    Flame,
    HeartPulse,
    Mail,
    MapPin,
    Moon,
    Phone,
    ShieldCheck,
    Sparkles,
    Sun,
    Ticket,
    Zap,
} from "lucide-react";

import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

async function getCurrentYear() {
    "use cache";
    cacheLife("max");
    return new Date().getFullYear();
}

// ─── LAYOUT ───────────────────────────────────────────────────────────────────

/** Shared page gutter so the header and every section line up on the same edges. */
const container = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

/** One vertical rhythm for every section, so the gaps between blocks stay equal. */
const sectionY = "py-14 sm:py-18 lg:py-24";

/** Small uppercase label that sits above every section heading. */
const eyebrow =
    "inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const STATS = [
    { value: "1", label: "FIFA-grade pitch", icon: ShieldCheck },
    { value: "24/7", label: "Slots every hour", icon: Clock },
    { value: "2k+", label: "Matches hosted", icon: Ticket },
];

const FEATURES = [
    {
        icon: Zap,
        title: "Open 24/7, floodlit",
        copy: "High-lux LED lights keep every corner bright — day or night, whenever you kick off.",
    },
    {
        icon: ShieldCheck,
        title: "FIFA-grade turf",
        copy: "A true, consistent bounce on premium astroturf — built for fast, technical football.",
    },
    {
        icon: Droplets,
        title: "Showers & lockers",
        copy: "Fresh changing rooms, hot showers and secure lockers so you can head out after.",
    },
    {
        icon: Car,
        title: "Free parking",
        copy: "Dedicated car and bike parking right at the gate. No circling the block.",
    },
    {
        icon: HeartPulse,
        title: "First aid on site",
        copy: "A stocked medical kit and trained staff are always a whistle away.",
    },
    {
        icon: Ticket,
        title: "Instant confirmation",
        copy: "Book, pay and get your match pass in seconds. No calls, no waiting.",
    },
];

const STEPS = [
    {
        icon: CalendarDays,
        title: "Pick your date",
        copy: "See live availability for the next ten days and choose the day that suits your squad.",
    },
    {
        icon: Clock,
        title: "Choose your hour",
        copy: "Tap one or more 60-minute slots. Off-peak and floodlit pricing is shown upfront.",
    },
    {
        icon: CreditCard,
        title: "Pay & play",
        copy: "Pay in full or just 25% today. Your match pass arrives instantly by SMS and email.",
    },
];

const PLANS = [
    {
        name: "Off-peak",
        price: 750,
        icon: Sun,
        tagline: "Weekday mornings & afternoons",
        features: [
            "60-minute pitch slot",
            "Free cancellation up to 4 hrs",
            "Showers & lockers included",
            "Free car & bike parking",
        ],
        featured: false,
    },
    {
        name: "Floodlit peak",
        price: 850,
        icon: Moon,
        tagline: "Every night, 6 PM onwards",
        features: [
            "60-minute pitch slot",
            "Free cancellation up to 4 hrs",
            "High-lux LED floodlights",
            "Showers & lockers included",
        ],
        featured: true,
    },
];

const FAQS = [
    {
        q: "How do I book a slot?",
        a: "Choose a date and time on the booking page, select one or more hourly slots, and pay online. Your match pass is sent instantly by SMS and email.",
    },
    {
        q: "Can I cancel or reschedule?",
        a: "Yes. You can cancel free of charge up to 4 hours before your slot starts. Inside 4 hours, the booking is non-refundable.",
    },
    {
        q: "What footwear should we bring?",
        a: "Moulded rubber studs or turf trainers only. Metal spikes are strictly prohibited to protect the playing surface.",
    },
    {
        q: "Is parking available?",
        a: "Free car and bike parking is available at the venue. Arrive 10 minutes early so you have time to warm up and check in.",
    },
    {
        q: "Do you provide equipment?",
        a: "The pitch and match ball are included. Bibs and a certified referee can be arranged at the venue — just ask the front desk.",
    },
];

const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default async function HomePage() {
    const currentYear = await getCurrentYear();

    return (
        <div className="min-h-screen scroll-smooth bg-[#f7f8f6] text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
            {/* ─── NAV ─── */}
            <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70 dark:border-slate-800 dark:bg-slate-950/80">
                <div className={cn(container, "flex h-16 items-center justify-between gap-2")}>
                    <Link href="/" className="group flex items-center gap-2.5">
                        <span className="relative h-10 w-10 overflow-hidden rounded-2xl bg-slate-950 shadow-lg shadow-emerald-900/15 ring-1 ring-slate-900/10 transition group-hover:shadow-emerald-700/25">
                            <Image
                                src="/images/logo.png"
                                alt="Game On turf club"
                                fill
                                sizes="40px"
                                priority
                                className="object-cover"
                            />
                        </span>
                        <span className="flex flex-col leading-none">
                            <span className="text-sm font-black tracking-[0.18em] text-slate-900 dark:text-white">
                                GAME ON
                            </span>
                            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                                Cricket &amp; Football Turf
                            </span>
                        </span>
                    </Link>

                    <div className="flex items-center gap-2.5">
                        <nav className="hidden items-center gap-0.5 rounded-full border border-slate-200/70 bg-white/70 p-1 shadow-sm shadow-slate-900/[0.03] md:flex dark:border-slate-800 dark:bg-slate-900/60">
                            {[
                                { label: "Facilities", href: "#facilities" },
                                { label: "How it works", href: "#how-it-works" },
                                { label: "Pricing", href: "#pricing" },
                                { label: "FAQ", href: "#faq" },
                            ].map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-800 dark:text-slate-400 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </nav>

                        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700 sm:inline-flex dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            </span>
                            Open 24/7
                        </span>
                    </div>
                </div>

                {/* Mobile nav */}
                <nav className="flex items-center gap-1 overflow-x-auto border-t border-slate-200/60 px-4 py-2 md:hidden dark:border-slate-800">
                    {[
                        { label: "Facilities", href: "#facilities" },
                        { label: "How it works", href: "#how-it-works" },
                        { label: "Pricing", href: "#pricing" },
                        { label: "FAQ", href: "#faq" },
                    ].map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="shrink-0 rounded-full bg-slate-100/80 px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-800 dark:bg-slate-900 dark:text-slate-300"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
            </header>

            <main>
                {/* ─── HERO ─── */}
                <section className="relative isolate overflow-hidden bg-[#04110b] text-white">
                    <div aria-hidden className="pointer-events-none absolute inset-0">
                        <div className="bg-pitch-grid absolute inset-0" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.34),transparent_55%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(52,211,153,0.14),transparent_50%)]" />
                        <div className="animate-glow-pulse absolute -right-24 top-10 h-80 w-80 rounded-full bg-lime-300/10 blur-3xl" />
                        <div className="animate-glow-pulse absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl [animation-delay:-2s]" />
                        <svg
                            className="absolute -left-40 top-1/2 h-[640px] w-[640px] -translate-y-1/2 text-white/[0.055]"
                            viewBox="0 0 400 400"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <rect x="8" y="8" width="384" height="384" stroke="currentColor" strokeWidth="2" />
                            <line x1="200" y1="8" x2="200" y2="392" stroke="currentColor" strokeWidth="2" />
                            <circle cx="200" cy="200" r="62" stroke="currentColor" strokeWidth="2" />
                            <circle cx="200" cy="200" r="4" fill="currentColor" />
                            <rect x="8" y="110" width="46" height="180" stroke="currentColor" strokeWidth="2" />
                            <rect x="346" y="110" width="46" height="180" stroke="currentColor" strokeWidth="2" />
                        </svg>
                        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
                    </div>

                    <div
                        className={cn(
                            container,
                            "relative grid grid-cols-1 items-center gap-14 pb-24 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-32 lg:pt-20"
                        )}
                    >
                        {/* Copy */}
                        <div className="animate-fade-up min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold text-emerald-300 backdrop-blur">
                                    <span className="relative flex h-1.5 w-1.5">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                    </span>
                                    Open now
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium text-white/70 backdrop-blur">
                                    <Sparkles className="h-3 w-3 text-lime-300" />
                                    Tiruchengode&apos;s premium turf
                                </span>
                            </div>

                            <h1 className="mt-7 text-4xl font-black leading-[0.96] tracking-tight text-balance sm:text-5xl lg:text-[clamp(3rem,5.6vw,4.75rem)]">
                                Own the pitch.
                                <span className="mt-1.5 block bg-gradient-to-r from-lime-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent">
                                    Book in seconds.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
                                FIFA-grade five-a-side football in the heart of Tiruchengode. Floodlit
                                nights, free parking and instant confirmation — all from your phone.
                            </p>

                            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
                                <a
                                    href="#pricing"
                                    className={cn(
                                        buttonVariants({ size: "lg" }),
                                        "h-12 gap-2 rounded-xl bg-gradient-to-r from-lime-300 to-emerald-300 px-6 text-sm font-bold text-emerald-950 shadow-xl shadow-lime-400/15 transition hover:brightness-105 hover:shadow-lime-400/25"
                                    )}
                                >
                                    See pricing
                                </a>
                                <a
                                    href="tel:+919876543210"
                                    className={cn(
                                        buttonVariants({ variant: "outline", size: "lg" }),
                                        "h-12 gap-2 rounded-xl border-white/15 bg-white/[0.04] px-6 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10 hover:text-white dark:border-white/15 dark:bg-white/[0.04] dark:hover:bg-white/10"
                                    )}
                                >
                                    <Phone className="h-4 w-4 text-emerald-300" />
                                    +91 96558 68785
                                </a>
                            </div>

                            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[11px] text-white/50">
                                <span className="flex items-center gap-1.5">
                                    <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                                    Palani Andavar Kovil Thottam, Seetharampalayam, Tiruchengode
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Clock className="h-3.5 w-3.5 text-emerald-400" />
                                    Available 24/7
                                </span>
                            </div>
                        </div>

                        {/* Image card */}
                        <div
                            className="animate-fade-up relative mx-auto w-full min-w-0 max-w-xl [animation-delay:120ms] lg:max-w-none"
                        >
                            <div
                                aria-hidden
                                className="animate-glow-pulse absolute -inset-6 rounded-[44px] bg-gradient-to-tr from-emerald-500/25 via-lime-300/10 to-transparent blur-2xl"
                            />
                            <div className="relative rounded-[32px] bg-gradient-to-br from-white/25 via-white/5 to-lime-300/20 p-px shadow-2xl shadow-black/50">
                                <div className="relative aspect-[4/3] overflow-hidden rounded-[31px] bg-[#04110b]">
                                    <Image
                                        src="/images/image.png"
                                        alt="The FIFA-grade turf at Game On Turf Club, lit by the evening sun"
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 560px"
                                        className="object-cover transition duration-700 hover:scale-[1.03]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#04110b] via-[#04110b]/25 to-transparent" />

                                    <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[10px] font-semibold text-white/90 backdrop-blur-md">
                                        <ShieldCheck className="h-3 w-3 text-emerald-400" />
                                        FIFA-grade astroturf
                                    </span>

                                    <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div>
                                                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">
                                                    Available 24/7
                                                </p>
                                                <p className="mt-1 text-sm font-bold">Slots open now</p>
                                            </div>
                                            <span className="rounded-full bg-gradient-to-r from-lime-300 to-emerald-300 px-3 py-1 text-[10px] font-bold text-emerald-950">
                                                From ₹750/hr
                                            </span>
                                        </div>
                                        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                                            {["60-min slots", "LED floodlights", "Free parking"].map(
                                                (item) => (
                                                    <span
                                                        key={item}
                                                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[9px] font-semibold text-white/70"
                                                    >
                                                        <Check className="h-2.5 w-2.5 text-lime-300" strokeWidth={3} />
                                                        {item}
                                                    </span>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="animate-float-slow absolute -bottom-5 -left-3 hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0a2118]/90 px-3.5 py-2.5 shadow-xl shadow-black/30 backdrop-blur-md sm:flex lg:-left-6">
                                <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-lime-300 to-emerald-400 text-emerald-950">
                                    <Zap className="h-4 w-4" />
                                </span>
                                <div>
                                    <p className="text-[10px] font-bold text-white">Floodlit every night</p>
                                    <p className="text-[9px] text-white/45">Bright across the full pitch</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── STATS ─── */}
                <div className={cn(container, "relative z-10 -mt-10")}>
                    <div className="grid grid-cols-3 gap-px overflow-hidden rounded-3xl border border-white/70 bg-slate-200/70 shadow-2xl shadow-emerald-950/10 dark:border-slate-800 dark:bg-slate-800">
                        {STATS.map((stat) => (
                            <div
                                key={stat.label}
                                className="group flex flex-col items-center justify-center gap-2 bg-white/95 px-3 py-5 text-center backdrop-blur sm:flex-row sm:gap-3.5 sm:px-5 sm:py-6 dark:bg-slate-900"
                            >
                                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-600/20 transition group-hover:scale-105">
                                    <stat.icon className="h-4 w-4" />
                                </span>
                                <div className="sm:text-left">
                                    <p className="bg-gradient-to-br from-emerald-700 to-teal-500 bg-clip-text text-2xl font-black leading-none tracking-tight text-transparent dark:from-emerald-300 dark:to-lime-300">
                                        {stat.value}
                                    </p>
                                    <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.13em] text-slate-400 sm:text-[10px]">
                                        {stat.label}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ─── FEATURES ─── */}
                <section id="facilities" className={cn(container, "scroll-mt-28", sectionY)}>
                    <div className="max-w-2xl">
                        <p className={eyebrow}>
                            <span className="h-1 w-1 rounded-full bg-emerald-500" />
                            The venue
                        </p>
                        <h2 className="mt-4 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-[2.6rem] lg:leading-[1.08]">
                            Everything you need for a great game.
                        </h2>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                            From the first whistle to the last, the details are handled. Turn up,
                            play, and head home fresh.
                        </p>
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {FEATURES.map((feature, index) => (
                            <div
                                key={feature.title}
                                className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-emerald-300/80 hover:shadow-xl hover:shadow-emerald-900/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-800"
                            >
                                <div
                                    aria-hidden
                                    className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-400/0 blur-2xl transition duration-500 group-hover:bg-emerald-400/25"
                                />
                                <span
                                    aria-hidden
                                    className="pointer-events-none absolute right-5 top-4 text-[11px] font-black tracking-widest text-slate-900/[0.07] dark:text-white/[0.08]"
                                >
                                    0{index + 1}
                                </span>
                                <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-600/25 transition duration-300 group-hover:scale-105 group-hover:shadow-emerald-600/40">
                                    <feature.icon className="h-5 w-5" />
                                </span>
                                <h3 className="relative mt-5 text-base font-bold text-slate-900 dark:text-white">
                                    {feature.title}
                                </h3>
                                <p className="relative mt-2 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                                    {feature.copy}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ─── NIGHT GAMES ─── */}
                <section className={cn(container, "pb-14 pt-2 sm:pb-18 lg:pb-24")}>
                    <div className="relative overflow-hidden rounded-[36px] bg-[#06130e] p-2 text-white shadow-2xl shadow-emerald-950/25 sm:p-3">
                        <div aria-hidden className="pointer-events-none absolute inset-0">
                            <div className="bg-pitch-grid absolute inset-0" />
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.22),transparent_55%)]" />
                            <div className="animate-glow-pulse absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-lime-300/10 blur-3xl" />
                        </div>

                        <div className="relative grid grid-cols-1 overflow-hidden rounded-[28px] lg:grid-cols-[1.05fr_0.95fr]">
                            <div className="relative min-h-[300px] overflow-hidden sm:min-h-[360px] lg:min-h-[460px]">
                                <Image
                                    src="/images/dashboard.png"
                                    alt="Floodlit turf ready for an evening match"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover object-[center_65%] transition duration-700 hover:scale-[1.03]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#04110b]/90 via-[#04110b]/15 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#04110b]/10 lg:to-[#06130e]" />
                                <div className="absolute bottom-5 left-5 flex flex-wrap gap-2">
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur-md">
                                        <Moon className="h-3 w-3 text-lime-300" />
                                        Floodlit all night
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur-md">
                                        <Zap className="h-3 w-3 text-lime-300" />
                                        High-lux LEDs
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12 xl:p-14">
                                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-lime-300">
                                    After dark
                                </p>
                                <h2 className="mt-3 text-3xl font-black tracking-tight text-balance sm:text-4xl">
                                    Night games hit different.
                                </h2>
                                <p className="mt-3 text-sm leading-relaxed text-white/55">
                                    The sun drops, the lights come on, and the pitch gets faster. Bring
                                    your squad and play under the brightest lights in the neighbourhood.
                                </p>

                                <ul className="mt-6 space-y-2.5">
                                    {[
                                        "High-lux LED floodlights across the full pitch",
                                        "Cooler evenings and quicker, sharper football",
                                        "Kick-offs any hour, day or night",
                                    ].map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-white/75 backdrop-blur-sm transition hover:border-lime-300/20 hover:bg-white/[0.07]"
                                        >
                                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-300" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-6 inline-flex w-fit flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 backdrop-blur-sm">
                                    <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white/75">
                                        <Moon className="h-3.5 w-3.5 text-lime-300" />
                                        6 PM onwards
                                    </span>
                                    <span className="h-3 w-px bg-white/15" />
                                    <span className="text-[11px] font-semibold text-lime-300">
                                        Peak rate ₹850/hr
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── HOW IT WORKS ─── */}
                <section
                    id="how-it-works"
                    className={cn(
                        "relative scroll-mt-28 overflow-hidden border-y border-slate-200/70 bg-white dark:border-slate-800 dark:bg-slate-900",
                        sectionY
                    )}
                >
                    <div aria-hidden className="bg-pitch-grid-dark pointer-events-none absolute inset-0" />
                    <div className={cn(container, "relative")}>
                        <div className="mx-auto max-w-2xl text-center">
                            <p className={eyebrow}>
                                <span className="h-1 w-1 rounded-full bg-emerald-500" />
                                How it works
                            </p>
                            <h2 className="mt-4 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-[2.6rem] lg:leading-[1.08]">
                                From tap to kick-off in three steps.
                            </h2>
                        </div>

                        <div className="relative mt-11">
                            <div
                                aria-hidden
                                className="absolute left-[16%] right-[16%] top-[52px] hidden border-t border-dashed border-emerald-300/70 lg:block dark:border-emerald-800"
                            />
                            <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
                                {STEPS.map((step, index) => (
                                    <div
                                        key={step.title}
                                        className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 p-6 text-center shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-emerald-300/80 hover:shadow-xl hover:shadow-emerald-900/10 sm:p-7 dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-emerald-800"
                                    >
                                        <span
                                            aria-hidden
                                            className="pointer-events-none absolute -right-1 -top-5 text-[84px] font-black leading-none text-slate-900/[0.035] dark:text-white/[0.04]"
                                        >
                                            0{index + 1}
                                        </span>
                                        <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-600/25 ring-4 ring-white transition duration-300 group-hover:scale-105 dark:ring-slate-900">
                                            <step.icon className="h-6 w-6" />
                                        </span>
                                        <p className="relative mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                                            Step 0{index + 1}
                                        </p>
                                        <h3 className="relative mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                                            {step.title}
                                        </h3>
                                        <p className="relative mt-2 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                                            {step.copy}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── PRICING ─── */}
                <section
                    id="pricing"
                    className={cn(container, "relative scroll-mt-28", sectionY)}
                >
                    <div className="mx-auto max-w-2xl text-center">
                        <p className={eyebrow}>
                            <span className="h-1 w-1 rounded-full bg-emerald-500" />
                            Pricing
                        </p>
                        <h2 className="mt-4 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-[2.6rem] lg:leading-[1.08]">
                            Simple rates. No surprises.
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                            Every slot is a full 60 minutes. Pay in full or reserve with 25% today.
                        </p>
                    </div>

                    <div className="mx-auto mt-11 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2 md:items-center">
                        {PLANS.map((plan) => (
                            <div
                                key={plan.name}
                                className={cn(
                                    "relative overflow-hidden rounded-[28px] border p-6 transition duration-300 sm:p-8",
                                    plan.featured
                                        ? "border-lime-300/20 bg-gradient-to-br from-[#061a11] via-[#0a2418] to-[#0e3021] text-white shadow-2xl shadow-emerald-950/30 md:py-10"
                                        : "border-slate-200/80 bg-white shadow-xl shadow-slate-900/[0.04] hover:-translate-y-1 hover:border-emerald-300/80 hover:shadow-2xl hover:shadow-emerald-900/10 dark:border-slate-800 dark:bg-slate-900"
                                )}
                            >
                                {plan.featured && (
                                    <>
                                        <div
                                            aria-hidden
                                            className="pointer-events-none absolute inset-0"
                                        >
                                            <div className="bg-pitch-grid absolute inset-0 opacity-70" />
                                            <div className="animate-glow-pulse absolute -right-16 -top-20 h-56 w-56 rounded-full bg-lime-300/15 blur-3xl" />
                                        </div>
                                        <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-lime-300 to-emerald-300 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-emerald-950">
                                            <Sparkles className="h-2.5 w-2.5" />
                                            Most booked
                                        </span>
                                    </>
                                )}

                                <span
                                    className={cn(
                                        "relative grid h-11 w-11 place-items-center rounded-2xl",
                                        plan.featured
                                            ? "border border-white/10 bg-white/10 text-lime-300 backdrop-blur"
                                            : "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400"
                                    )}
                                >
                                    <plan.icon className="h-5 w-5" />
                                </span>

                                <h3
                                    className={cn(
                                        "relative mt-5 text-base font-bold",
                                        plan.featured ? "text-white" : "text-slate-900 dark:text-white"
                                    )}
                                >
                                    {plan.name}
                                </h3>
                                <p
                                    className={cn(
                                        "relative mt-0.5 text-[11px]",
                                        plan.featured
                                            ? "text-white/50"
                                            : "text-slate-500 dark:text-slate-400"
                                    )}
                                >
                                    {plan.tagline}
                                </p>

                                <div className="relative mt-6 flex items-end gap-1.5">
                                    <span
                                        className={cn(
                                            "text-5xl font-black leading-none tracking-tight",
                                            plan.featured &&
                                                "bg-gradient-to-r from-lime-200 to-emerald-300 bg-clip-text text-transparent"
                                        )}
                                    >
                                        {inr(plan.price)}
                                    </span>
                                    <span
                                        className={cn(
                                            "pb-1 text-xs font-medium",
                                            plan.featured ? "text-white/45" : "text-slate-400"
                                        )}
                                    >
                                        / hour
                                    </span>
                                </div>

                                <div
                                    className={cn(
                                        "relative my-6 h-px",
                                        plan.featured
                                            ? "bg-gradient-to-r from-white/15 via-white/10 to-transparent"
                                            : "bg-slate-100 dark:bg-slate-800"
                                    )}
                                />

                                <ul className="relative space-y-3">
                                    {plan.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className={cn(
                                                "flex items-start gap-2.5 text-[13px]",
                                                plan.featured
                                                    ? "text-white/75"
                                                    : "text-slate-600 dark:text-slate-300"
                                            )}
                                        >
                                            <span
                                                className={cn(
                                                    "mt-px grid h-4 w-4 shrink-0 place-items-center rounded-full",
                                                    plan.featured
                                                        ? "bg-lime-300/15 text-lime-300"
                                                        : "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
                                                )}
                                            >
                                                <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                                            </span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                        {[
                            { icon: Flame, text: "₹49 convenience fee per booking" },
                            { icon: ShieldCheck, text: "Free cancellation up to 4 hours before" },
                            { icon: CreditCard, text: "Pay in full or 25% today" },
                        ].map((item) => (
                            <span
                                key={item.text}
                                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-1.5 text-[10px] font-semibold text-slate-500 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400"
                            >
                                <item.icon className="h-3 w-3 text-emerald-600" />
                                {item.text}
                            </span>
                        ))}
                    </div>
                </section>

                {/* ─── FAQ ─── */}
                <section id="faq" className={cn(container, "scroll-mt-28", "pb-14 sm:pb-18 lg:pb-24")}>
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
                        <div>
                            <p className={eyebrow}>
                                <span className="h-1 w-1 rounded-full bg-emerald-500" />
                                Questions
                            </p>
                            <h2 className="mt-4 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-[2.6rem] lg:leading-[1.08]">
                                Good to know before you play.
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                                Still stuck? Call the venue and a real human will pick up.
                            </p>

                            <div className="mt-7 rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white to-emerald-50/70 p-5 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:to-emerald-950/30">
                                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                                    Talk to the venue
                                </p>
                                <a
                                    href="tel:+919876543210"
                                    className="group mt-3.5 flex items-center gap-3.5"
                                >
                                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-600/25 transition group-hover:scale-105">
                                        <Phone className="h-4 w-4" />
                                    </span>
                                    <span>
                                        <span className="block text-sm font-black tracking-tight text-slate-900 transition group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                                            +91 96558 68785
                                        </span>
                                        <span className="mt-0.5 block text-[10px] text-slate-500 dark:text-slate-400">
                                            Open 24/7, every day
                                        </span>
                                    </span>
                                </a>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {FAQS.map((faq, index) => (
                                <details
                                    key={faq.q}
                                    open={index === 0}
                                    className="group rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm transition duration-200 open:border-emerald-300/80 open:bg-gradient-to-br open:from-white open:to-emerald-50/60 open:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:open:border-emerald-800 dark:open:from-slate-900 dark:open:to-emerald-950/30"
                                >
                                    <summary className="flex cursor-pointer list-none items-center gap-3 text-sm font-bold text-slate-900 marker:content-none dark:text-white [&::-webkit-details-marker]:hidden">
                                        <span className="text-[10px] font-black tracking-wider text-emerald-600/70">
                                            0{index + 1}
                                        </span>
                                        <span className="flex-1">{faq.q}</span>
                                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-180 group-open:bg-emerald-600 group-open:text-white dark:bg-slate-800 dark:text-slate-400">
                                            <ChevronDown className="h-3.5 w-3.5" />
                                        </span>
                                    </summary>
                                    <p className="mt-3 pl-6 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                                        {faq.a}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── FINAL CTA ─── */}
                <section className={cn(container, "pb-14 sm:pb-18 lg:pb-24")}>
                    <div className="relative overflow-hidden rounded-[36px] bg-[#04110b] px-6 py-16 text-center text-white shadow-2xl shadow-emerald-950/25 sm:px-12 lg:py-24">
                        <div aria-hidden className="pointer-events-none absolute inset-0">
                            <div className="bg-pitch-grid absolute inset-0" />
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.32),transparent_60%)]" />
                            <div className="animate-glow-pulse absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-emerald-500/15 blur-3xl" />
                            <div className="animate-glow-pulse absolute -right-16 top-0 h-72 w-72 rounded-full bg-lime-300/10 blur-3xl [animation-delay:-2.5s]" />
                            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
                            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
                            <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-white/10" />
                            <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-white/[0.06]" />
                        </div>

                        <div className="relative mx-auto max-w-2xl">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold text-white/70 backdrop-blur">
                                <Sparkles className="h-3 w-3 text-lime-300" />
                                Ready when you are
                            </span>
                            <h2 className="mt-5 text-4xl font-black leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                                Your pitch is{" "}
                                <span className="bg-gradient-to-r from-lime-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent">
                                    waiting.
                                </span>
                            </h2>
                            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/55 sm:text-base">
                                Grab your squad, pick an hour, and we&apos;ll take care of the rest.
                                Tonight&apos;s slots are filling fast.
                            </p>

                            <div className="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
                                <a
                                    href="tel:+919876543210"
                                    className={cn(
                                        buttonVariants({ size: "lg" }),
                                        "h-12 gap-2 rounded-xl bg-gradient-to-r from-lime-300 to-emerald-300 px-7 text-sm font-bold text-emerald-950 shadow-xl shadow-lime-400/15 transition hover:brightness-105 hover:shadow-lime-400/25"
                                    )}
                                >
                                    <Phone className="h-4 w-4" />
                                    Call the venue
                                </a>
                            </div>

                            <p className="mt-5 flex items-center justify-center gap-1.5 text-[10px] text-white/40">
                                <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                                Free cancellation up to 4 hours before your slot
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            {/* ─── FOOTER ─── */}
            <footer className="relative overflow-hidden bg-[#04110b] text-white">
                <div aria-hidden className="pointer-events-none absolute inset-0">
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
                    <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
                    <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-lime-300/[0.06] blur-3xl" />
                </div>

                <div className={cn(container, "relative py-14 lg:py-16")}>
                    <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
                        <div>
                            <div className="flex items-center gap-2.5">
                                <span className="relative h-10 w-10 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
                                    <Image
                                        src="/images/logo.png"
                                        alt="Game On turf club"
                                        fill
                                        sizes="40px"
                                        className="object-cover"
                                    />
                                </span>
                                <span className="flex flex-col leading-none">
                                    <span className="text-sm font-black tracking-[0.18em] text-white">
                                        GAME ON
                                    </span>
                                    <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/45">
                                        Cricket &amp; Football Turf
                                    </span>
                                </span>
                            </div>
                            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/55">
                                A premium five-a-side football turf in Tiruchengode. Floodlit nights,
                                FIFA-grade surface and bookings that take seconds.
                            </p>
                            <p className="mt-4 flex items-start gap-2 text-[11px] text-white/50">
                                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                Palani Andavar Kovil Thottam, Seetharampalayam, Tiruchengode
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">
                                Explore
                            </p>
                            <ul className="mt-4 space-y-2.5 text-xs font-medium text-white/70">
                                {[
                                    { label: "Facilities", href: "#facilities" },
                                    { label: "Pricing", href: "#pricing" },
                                    { label: "FAQ", href: "#faq" },
                                ].map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="transition hover:text-lime-300"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">
                                Get in touch
                            </p>
                            <ul className="mt-4 space-y-2.5 text-xs font-medium text-white/70">
                                <li>
                                    <a
                                        href="tel:+919876543210"
                                        className="flex items-center gap-2 transition hover:text-lime-300"
                                    >
                                        <Phone className="h-3.5 w-3.5 text-emerald-400" />
                                        +91 96558 68785
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="mailto:play@gameon.turf"
                                        className="flex items-center gap-2 transition hover:text-lime-300"
                                    >
                                        <Mail className="h-3.5 w-3.5 text-emerald-400" />
                                        play@gameon.turf
                                    </a>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Clock className="h-3.5 w-3.5 text-emerald-400" />
                                    Open 24/7, every day
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-[10px] text-white/35 sm:flex-row">
                        <p>© {currentYear} Game On Turf Club. All rights reserved.</p>
                        <p className="flex items-center gap-1">
                            Built for players, by players
                            <span className="text-lime-300">·</span>
                            Tiruchengode, Namakkal, Tamil Nadu
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
