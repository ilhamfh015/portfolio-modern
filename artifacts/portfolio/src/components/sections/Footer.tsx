import { Instagram, Linkedin } from "lucide-react";

const socials = [
  { icon: Instagram, href: "https://instagram.com/lilhamm._", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/ilham-farhanul-hakim-5467bb322", label: "LinkedIn" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-7">
      <div className="container mx-auto flex flex-col items-center justify-between gap-5 px-6 sm:flex-row md:px-12">
        <div>
          <span className="font-serif text-sm font-semibold tracking-wide text-primary">IFH</span>
          <p className="mt-1 text-xs text-muted-foreground">&copy; {year} Ilham Farhanul Hakim. Hak cipta dilindungi.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-cv-dialog"))}
            className="mr-2 inline-flex min-h-11 items-center rounded-sm border border-foreground/10 px-4 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            data-testid="footer-view-cv"
          >
            Lihat CV
          </button>
          {socials.map(({ icon: Icon, ...social }) => (
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} data-testid={`footer-social-${social.label.toLowerCase()}`} className="flex h-11 w-11 items-center justify-center border border-foreground/10 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary">
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
