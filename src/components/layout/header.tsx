import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm md:flex">
          <Link href="#products" className="text-muted-foreground transition-colors hover:text-foreground">
            Products
          </Link>
          <Link href="#testimonials" className="text-muted-foreground transition-colors hover:text-foreground">
            Customers
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
            <Link href="#consultation">Request a Consultation</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
