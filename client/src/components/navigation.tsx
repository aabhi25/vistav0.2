import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "wouter";
import Logo from "@/components/logo";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const [location] = useLocation();
  const productsDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (productsDropdownRef.current && !productsDropdownRef.current.contains(event.target as Node)) {
        setIsProductsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToSection = (sectionId: string) => {
    // If not on home page, navigate to home page with hash
    if (location !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    // If on home page, scroll directly to section
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border transition-shadow duration-200 ${isScrolled ? "shadow-sm" : ""}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <div className="flex-shrink-0 flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity">
                <Logo className="w-10 h-10" />
                <span className="text-xl font-bold text-foreground">AI Chroney</span>
              </div>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <div className="relative" ref={productsDropdownRef}>
                <button 
                  onClick={() => setIsProductsOpen(!isProductsOpen)}
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors duration-200"
                  data-testid="nav-products"
                >
                  Products
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isProductsOpen ? 'rotate-180' : ''}`} />
                </button>
                {isProductsOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-background border border-border rounded-lg shadow-lg py-2 z-50">
                    <Link 
                      href="/products/chroney-assist"
                      className="block px-4 py-3 hover:bg-muted transition-colors duration-200"
                      onClick={() => setIsProductsOpen(false)}
                    >
                      <div className="font-medium text-foreground">Chroney Assist</div>
                      <div className="text-sm text-muted-foreground">AI Assistant for Sales & Support</div>
                    </Link>
                    <Link 
                      href="/products/ai-vista"
                      className="block px-4 py-3 hover:bg-muted transition-colors duration-200"
                      onClick={() => setIsProductsOpen(false)}
                    >
                      <div className="font-medium text-foreground">AI Vista</div>
                      <div className="text-sm text-muted-foreground">Visual Intelligence Platform</div>
                    </Link>
                  </div>
                )}
              </div>
              <Link 
                href="/playground"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="nav-playground"
              >
                Playground
              </Link>
              <Link 
                href="/faq"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="nav-faq"
              >
                FAQs
              </Link>
              <Link 
                href="/contact"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="nav-contact"
              >
                Contact
              </Link>
            </div>
          </div>
          
          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link href="/contact">
              <Button 
                className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors duration-200"
                data-testid="button-demo-desktop"
              >
                Book a Demo
              </Button>
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-foreground focus:outline-none"
              aria-label="Toggle mobile navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          id="mobile-navigation-menu"
          className="md:hidden bg-background border-t border-border"
          role="navigation"
          aria-label="Mobile navigation menu"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            <div>
              <button 
                onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                className="flex items-center justify-between px-3 py-2 text-muted-foreground hover:text-foreground transition-colors duration-200 w-full text-left"
                data-testid="nav-products-mobile"
              >
                Products
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMobileProductsOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileProductsOpen && (
                <div className="pl-6 space-y-1">
                  <Link 
                    href="/products/chroney-assist"
                    className="block px-3 py-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                    onClick={() => { setIsMobileMenuOpen(false); setIsMobileProductsOpen(false); }}
                  >
                    Chroney Assist
                  </Link>
                  <Link 
                    href="/products/ai-vista"
                    className="block px-3 py-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                    onClick={() => { setIsMobileMenuOpen(false); setIsMobileProductsOpen(false); }}
                  >
                    AI Vista
                  </Link>
                </div>
              )}
            </div>
            <Link 
              href="/playground"
              className="block px-3 py-2 text-muted-foreground hover:text-foreground transition-colors duration-200 w-full text-left"
              data-testid="nav-playground-mobile"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Playground
            </Link>
            <Link 
              href="/faq"
              className="block px-3 py-2 text-muted-foreground hover:text-foreground transition-colors duration-200 w-full text-left"
              data-testid="nav-faq-mobile"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              FAQs
            </Link>
            <Link 
              href="/contact"
              className="block px-3 py-2 text-muted-foreground hover:text-foreground transition-colors duration-200 w-full text-left"
              data-testid="nav-contact-mobile"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link href="/contact" className="w-full mt-2">
              <Button 
                className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors duration-200"
                data-testid="button-demo-mobile"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book a Demo
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
