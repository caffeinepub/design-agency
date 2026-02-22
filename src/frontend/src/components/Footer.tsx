import { SiInstagram, SiLinkedin, SiX } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'design-agency'
  );

  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-20 px-6 lg:px-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          <div>
            <h2 className="font-display font-black text-5xl md:text-6xl lg:text-7xl tracking-tighter mb-6">
              Let's create
              <br />
              together
            </h2>
            <p className="text-xl text-primary-foreground/80 font-light leading-relaxed max-w-lg">
              Ready to transform your brand? Get in touch and let's start a conversation about your next project.
            </p>
          </div>

          <div className="flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-sm tracking-widest uppercase mb-3 text-primary-foreground/60">
                  Email
                </h3>
                <a
                  href="mailto:hello@studio.design"
                  className="text-2xl font-display font-bold hover:text-accent transition-colors"
                >
                  hello@studio.design
                </a>
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-widest uppercase mb-3 text-primary-foreground/60">
                  Follow Us
                </h3>
                <div className="flex gap-6">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-2xl hover:text-accent transition-colors"
                    aria-label="Instagram"
                  >
                    <SiInstagram />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-2xl hover:text-accent transition-colors"
                    aria-label="LinkedIn"
                  >
                    <SiLinkedin />
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-2xl hover:text-accent transition-colors"
                    aria-label="X (Twitter)"
                  >
                    <SiX />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>© {currentYear} Studio. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Built with <Heart className="w-4 h-4 text-accent fill-accent" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
