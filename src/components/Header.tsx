import { Button } from "@/components/ui/button";
import { Menu, Phone } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary">
            <span className="text-xl font-bold text-primary-foreground">TC</span>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none text-primary">Taneja Classes</h1>
            <p className="text-xs text-muted-foreground">Since 2014</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <button onClick={() => scrollToSection("home")} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Home
          </button>
          <button onClick={() => scrollToSection("courses")} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Courses
          </button>
          <button onClick={() => scrollToSection("why-us")} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Why Us
          </button>
          <button onClick={() => scrollToSection("testimonials")} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Reviews
          </button>
          <button onClick={() => scrollToSection("contact")} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Contact
          </button>
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:08511603909" className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
            <Phone className="h-4 w-4" />
            <span>08511603909</span>
          </a>
          <Button variant="accent" size="default" onClick={() => scrollToSection("contact")}>
            Join Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-card">
          <nav className="container flex flex-col py-4 gap-3">
            <button onClick={() => scrollToSection("home")} className="text-sm font-medium text-foreground hover:text-primary transition-colors text-left py-2">
              Home
            </button>
            <button onClick={() => scrollToSection("courses")} className="text-sm font-medium text-foreground hover:text-primary transition-colors text-left py-2">
              Courses
            </button>
            <button onClick={() => scrollToSection("why-us")} className="text-sm font-medium text-foreground hover:text-primary transition-colors text-left py-2">
              Why Us
            </button>
            <button onClick={() => scrollToSection("testimonials")} className="text-sm font-medium text-foreground hover:text-primary transition-colors text-left py-2">
              Reviews
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-sm font-medium text-foreground hover:text-primary transition-colors text-left py-2">
              Contact
            </button>
            <a href="tel:08511603909" className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors py-2">
              <Phone className="h-4 w-4" />
              <span>08511603909</span>
            </a>
            <Button variant="accent" size="default" onClick={() => scrollToSection("contact")} className="w-full">
              Join Now
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
