"use client"

import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from "@/components/ui/sheet"

export default function Navbar() {
  return (
    <header className="bg-white text-gray-800 py-4 px-6 md:px-8 flex items-center justify-between shadow-sm">
      <Link href="/" className="flex items-center gap-2" prefetch={false}>
        {/* Logo simplificado */}
        <img
          src="/logo-filcam-distribuidora.png"
          alt="FILCAM Distribuidora Logo"
          className="h-12 w-auto object-contain"
          onError={(e) => {
            // Fallback a logo alternativo si hay error
            const target = e.target as HTMLImageElement
            target.src = '/logo-filcam.png'
          }}
        />
        <span className="sr-only">FILCAM Distribuidora</span>
      </Link>
      <nav className="hidden md:flex items-center gap-6">
        <Link href="/" className="hover:underline underline-offset-4" prefetch={false}>
          Inicio
        </Link>
        <Link href="/#about" className="hover:underline underline-offset-4" prefetch={false}>
          Nosotros
        </Link>
        <Link href="/#products" className="hover:underline underline-offset-4" prefetch={false}>
          Productos
        </Link>
        <Link href="/lista-precios" className="hover:underline underline-offset-4" prefetch={false}>
          Lista Precios Clientes
        </Link>
        <Link href="/contacto" className="hover:underline underline-offset-4" prefetch={false}>
          Contacto
        </Link>
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" className="md:hidden">
            <MenuIcon className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-6 mt-6">
            <SheetClose asChild>
              <Link href="/" className="text-lg font-medium hover:underline underline-offset-4" prefetch={false}>
                Inicio
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/#about" className="text-lg font-medium hover:underline underline-offset-4" prefetch={false}>
                Nosotros
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/#products" className="text-lg font-medium hover:underline underline-offset-4" prefetch={false}>
                Productos
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/lista-precios" className="text-lg font-medium hover:underline underline-offset-4" prefetch={false}>
                Lista Precios Clientes
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/contacto" className="text-lg font-medium hover:underline underline-offset-4" prefetch={false}>
                Contacto
              </Link>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  )
}
