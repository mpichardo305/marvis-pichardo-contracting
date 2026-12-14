import { Button } from "@/components/ui/button"
import Logo from "@/components/Logo"

export default function SiteHeader() {
  return (
  <header className="sticky top-0 z-50 w-full overflow-hidden border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <svg
      className="pointer-events-none absolute right-0 top-1/2 h-12 w-10 -translate-y-1/2 opacity-90 md:hidden"
      viewBox="0 0 60 64"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="headerChevronGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2a6bb8" />
          <stop offset="100%" stopColor="#0d2d55" />
        </linearGradient>
      </defs>
      <polygon points="60,0 20,32 60,64" fill="url(#headerChevronGrad)" />
      <polygon points="60,20 40,32 60,44" fill="#ffffff" opacity="0.25" />
    </svg>
    <div className="container relative z-10 mx-auto grid grid-cols-[1fr_auto_1fr] min-h-16 items-center gap-3 py-2">
      <div className="flex items-center gap-2 justify-self-start">
        <Logo className="h-8 w-8 shrink-0" />
        <div className="flex flex-col leading-tight">
          <span className="whitespace-nowrap text-lg font-bold sm:text-xl">Clever Builders LLC</span>
          <span className="whitespace-nowrap text-[9px] font-medium uppercase tracking-wide text-muted-foreground sm:text-[10px]">
            <span className="sm:hidden">Certified GC &middot; Licensed &amp; Insured</span>
            <span className="hidden sm:inline">Certified General Contractor &middot; Licensed &amp; Insured</span>
          </span>
        </div>
      </div>
      <nav className="hidden md:flex gap-6 justify-self-center">
        <a
          href="/#services"
          className="inline-block text-sm font-medium transition-all duration-200 hover:scale-110 hover:font-bold hover:text-primary"
        >
          Services
        </a>
        <a
          href="/#about"
          className="inline-block text-sm font-medium transition-all duration-200 hover:scale-110 hover:font-bold hover:text-primary"
        >
          About
        </a>
        <a
          href="/#projects"
          className="inline-block text-sm font-medium transition-all duration-200 hover:scale-110 hover:font-bold hover:text-primary"
        >
          Projects
        </a>
        <a
          href="/#contact"
          className="inline-block text-sm font-medium transition-all duration-200 hover:scale-110 hover:font-bold hover:text-primary"
        >
          Contact
        </a>
      </nav>
      <a href="tel:239-200-1991" className="inline-flex justify-self-end">
        <Button size="sm" className="sm:h-10 sm:px-4 sm:py-2">
          <span className="sm:hidden">Call</span>
          <span className="hidden sm:inline">Call 239-200-1991</span>
        </Button>
      </a>
    </div>
  </header>
  )
}
