"use client";

import Link from "next/link";
import { Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-white/10 shadow-sm">
      <div className="container px-4 py-4 mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              Dealer Hub Marketplace
            </Link>
            
            <nav className="hidden lg:flex items-center space-x-8">
              <Link 
                href="/marketplace" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-200 hover:scale-105"
              >
                Apps
              </Link>
              <Link 
                href="/connectors" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-200 hover:scale-105"
              >
                Connectors
              </Link>
              <Link 
                href="/data" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-200 hover:scale-105"
              >
                Data
              </Link>
              <Link 
                href="/dashboard" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-200 hover:scale-105"
              >
                Dashboard
              </Link>
              <Link 
                href="/dms" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-200 hover:scale-105"
              >
                DMS
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" className="hidden sm:flex hover:bg-primary/5 hover:border-primary/20">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            
            <Button size="sm" className="btn-gradient hidden sm:flex">
              Sign In
            </Button>
            
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border/50">
            <nav className="flex flex-col space-y-4 pt-4">
              <Link 
                href="/marketplace" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Apps
              </Link>
              <Link 
                href="/connectors" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Connectors
              </Link>
              <Link 
                href="/data" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Data
              </Link>
              <Link 
                href="/dashboard" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link 
                href="/dms" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                DMS
              </Link>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="outline" size="sm" className="justify-start">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button size="sm" className="btn-gradient">
                  Sign In
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
