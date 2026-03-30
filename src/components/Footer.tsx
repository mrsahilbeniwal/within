export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background w-full border-t border-outline/10 mt-32">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 py-16 gap-8 max-w-screen-2xl mx-auto">
        
        <div className="text-lg font-bold text-on-surface font-headline uppercase tracking-tighter">
          The Scene Within
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          <a
            className="font-body text-[0.75rem] tracking-[0.1rem] uppercase text-on-surface/40 hover:text-primary transition-colors"
            href="#"
          >
            Privacy
          </a>
          <a
            className="font-body text-[0.75rem] tracking-[0.1rem] uppercase text-on-surface/40 hover:text-primary transition-colors"
            href="#"
          >
            Terms
          </a>
          <a
            className="font-body text-[0.75rem] tracking-[0.1rem] uppercase text-on-surface/40 hover:text-primary transition-colors"
            href="#"
          >
            LinkedIn
          </a>
          <a
            className="font-body text-[0.75rem] tracking-[0.1rem] uppercase text-on-surface/40 hover:text-primary transition-colors"
            href="#"
          >
            Instagram
          </a>
        </div>
        
        <div className="font-body text-[0.75rem] tracking-[0.1rem] uppercase text-on-surface/50 text-center md:text-right">
          © {currentYear} The Scene Within. Architectural Void.
        </div>
      </div>
    </footer>
  )
}
