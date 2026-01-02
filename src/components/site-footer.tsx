import { Car } from 'lucide-react';

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row md:px-6">
        <div className="flex items-center space-x-2">
          <Car className="h-5 w-5 text-secondary" />
          <p className="text-sm text-foreground/80">
            &copy; {currentYear} Ride Share. All rights reserved.
          </p>
        </div>
        <div className="flex items-center space-x-4 text-sm text-foreground/80">
          <a href="#" className="hover:text-primary">Terms of Service</a>
          <a href="#" className="hover:text-primary">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
