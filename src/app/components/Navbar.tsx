"use client";
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Biografía', href: '/biografia' },
    { name: 'Propuesta', href: '/clima-perfecto' },
    { name: 'Noticias', href: '/noticias' },
    { name: 'Medios', href: '/medios' },
    { name: 'Organigrama', href: '/organigrama' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="font-black text-2xl tracking-tighter">
              RAMÓN <span className="text-orange-500">DAZA</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-gray-700 hover:text-orange-500 font-medium transition">
                  {link.name}
                </Link>
              ))}
              <Link href="/donaciones" className="bg-orange-500 text-white px-6 py-2 rounded-full font-bold hover:bg-orange-600">
                DONACIONES
              </Link>
            </div>
          </div>
          
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
      </div>
    </nav>
  );
}