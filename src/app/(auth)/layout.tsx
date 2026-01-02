import Link from "next/link";
import { Car } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
       <header className="absolute top-0 z-50 w-full">
          <div className="container mx-auto flex h-16 items-center px-4 md:px-6">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <Car className="h-6 w-6 text-secondary" />
              <span className="font-headline text-lg font-bold">
                Ride Share
              </span>
            </Link>
          </div>
        </header>
      <main className="flex flex-1 items-center justify-center p-4">
        {children}
      </main>
    </div>
  );
}
