import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { HandHeart, Menu } from 'lucide-react';
import Link from 'next/link';

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Button variant="ghost" asChild>
    <Link href={href}>{children}</Link>
  </Button>
);

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg mr-6">
          <HandHeart className="h-6 w-6 text-primary" />
          <span className="font-headline">FoodConnect</span>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          <NavLink href="/donate">Donate</NavLink>
          <NavLink href="/donations">View Donations</NavLink>
        </nav>
        <div className="md:hidden ml-auto">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 pt-8">
                <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                  <HandHeart className="h-6 w-6 text-primary" />
                  <span className="font-headline">FoodConnect</span>
                </Link>
                <nav className="flex flex-col gap-2">
                  <NavLink href="/donate">Donate</NavLink>
                  <NavLink href="/donations">View Donations</NavLink>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
