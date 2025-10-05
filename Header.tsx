import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import aruxLogo from 'figma:asset/46d346884f06dd856c1a9ae12ee6eb168f8b4b8e.png';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'Courses', href: '#courses' },
    { name: 'About', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8" aria-label="Top">
        <div className="flex w-full items-center justify-between border-b border-orange-500 py-6 lg:border-none">
          <div className="flex items-center">
            <a href="#home">
              <span className="sr-only">Arux Hub</span>
              <img className="h-10 w-auto" src={aruxLogo} alt="Arux Hub" />
            </a>
          </div>
          <div className="ml-10 hidden space-x-8 lg:block">
            {navigation.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-medium text-gray-700 hover:text-orange-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="ml-10 hidden space-x-4 lg:block">
            <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50">
              Sign In
            </Button>
            <Button className="bg-orange-600 hover:bg-orange-700">
              Get Started
            </Button>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="space-y-2 pb-3 pt-2">
              {navigation.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-2 font-medium text-gray-700 hover:text-orange-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-4 space-y-2 px-3">
                <Button variant="outline" className="w-full border-orange-500 text-orange-600 hover:bg-orange-50">
                  Sign In
                </Button>
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}