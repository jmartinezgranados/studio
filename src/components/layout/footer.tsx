import { Logo } from '@/components/logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row md:px-6">
        <Logo />
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Summit Cloud. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
