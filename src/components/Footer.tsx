import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <span className="text-xl font-bold text-accent-foreground">TC</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Taneja Classes</h3>
                <p className="text-xs text-primary-foreground/80">Since 2014</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Empowering students with conceptual clarity and academic excellence for over 12 years in Karnal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => scrollToSection("home")} className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("courses")} className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Courses
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("why-us")} className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("testimonials")} className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Testimonials
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("contact")} className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-lg font-bold mb-4">Our Courses</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Mathematics (Class 9-12)</li>
              <li>Accountancy (Class 11-12)</li>
              <li>Science (Class 9-10)</li>
              <li>Economics (Class 11-12)</li>
              <li>Business Studies</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-primary-foreground/80">
                  SCO-107, Opposite Life Care Hospital, Sector 7, Karnal
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <a href="tel:08511603909" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  08511603909
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-primary-foreground/80">info@tanejaclasses.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/80">
          <p>© 2024 Taneja Classes. All rights reserved. | Built for academic excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
