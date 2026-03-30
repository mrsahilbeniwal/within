export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav">
      <div className="flex justify-between items-center px-8 py-6 max-w-screen-2xl mx-auto">
        <div className="text-xl font-bold tracking-tighter text-[#E4E1E7] font-headline">
          The Scene Within
        </div>
        <div className="hidden md:flex items-center space-x-12">
          <a
            className="font-headline tracking-tight text-sm uppercase font-bold text-primary-container relative after:content-[''] after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-primary-container after:rounded-full transition-colors duration-300"
            href="#services"
          >
            Services
          </a>
          <a
            className="font-headline tracking-tight text-sm uppercase font-bold text-on-surface/70 hover:text-on-surface transition-colors duration-300"
            href="#philosophy"
          >
            Philosophy
          </a>
        </div>
        <a href="#booking" className="bg-primary-container text-on-primary-container px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all scale-95 active:opacity-80">
          Consultation
        </a>
      </div>
    </nav>
  )
}
