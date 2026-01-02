import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Car,
  Users,
  Wallet,
  CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';

const featureCards = [
  {
    icon: <Users className="h-10 w-10 text-secondary" />,
    title: 'Smart Ride Pooling',
    description: 'Our AI-powered algorithm matches you with neighbors and colleagues taking similar routes.',
    image: PlaceHolderImages.find(img => img.id === 'feature-shared-rides'),
  },
  {
    icon: <Car className="h-10 w-10 text-secondary" />,
    title: 'Reduce Your Carbon Footprint',
    description: 'Every shared ride contributes to fewer cars on the road, less traffic, and cleaner air.',
    image: PlaceHolderImages.find(img => img.id === 'feature-sustainability'),
  },
  {
    icon: <Wallet className="h-10 w-10 text-secondary" />,
    title: 'Save on Commute Costs',
    description: 'Share the cost of fuel and maintenance. Keep more money in your pocket for things that matter.',
    image: PlaceHolderImages.find(img => img.id === 'feature-cost-saving'),
  },
];

const howItWorksSteps = [
  {
    step: 1,
    title: 'Sign Up & Create Profile',
    description: 'Quickly sign up as a passenger or a driver. Driver verification is fast and secure.',
  },
  {
    step: 2,
    title: 'Book Your Shared Ride',
    description: 'Enter your pickup, drop-off location and preferred time window. We handle the rest.',
  },
  {
    step: 3,
    title: 'Share, Ride & Save',
    description: 'Get matched, meet your pool-mates, and enjoy a greener, cheaper, and more social commute.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-20 md:py-32 lg:py-40">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col justify-center space-y-6">
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                  Share Your Ride.
                  <br />
                  Heal Our Planet.
                </h1>
                <p className="max-w-[600px] text-lg text-foreground/80 md:text-xl">
                  Ride Share is the smart carpooling solution for eco-conscious
                  commuters. Join a community that's driving change, one shared
                  ride at a time.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button asChild size="lg" className="font-semibold">
                    <Link href="/signup">
                      Get Started <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="font-semibold">
                    <Link href="#features">Learn More</Link>
                  </Button>
                </div>
              </div>
              <div className="relative hidden lg:block">
                {heroImage && (
                   <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    width={1200}
                    height={800}
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover"
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section id="features" className="w-full bg-card py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-semibold text-muted-foreground">
                  Key Features
                </div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  A Smarter Way to Commute
                </h2>
                <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Ride Share makes carpooling simple, safe, and rewarding.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:grid-cols-3">
              {featureCards.map((feature, index) => (
                <Card key={index} className="h-full transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <CardHeader className="flex flex-col items-center text-center">
                    {feature.icon}
                    <CardTitle className="mt-4 font-headline text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center text-foreground/80">
                    {feature.description}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="w-full py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
               <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-semibold text-muted-foreground">
                  How It Works
                </div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  Get Started in 3 Easy Steps
                </h2>
                <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Joining the Ride Share community is as easy as 1-2-3.
                </p>
              </div>
            </div>
            <div className="relative mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-3">
              <div className="absolute left-0 top-1/2 hidden h-0.5 w-full -translate-y-1/2 bg-border md:block"></div>
               {howItWorksSteps.map((step) => (
                <div key={step.step} className="relative flex flex-col items-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-background font-headline text-2xl font-bold text-primary">
                    {step.step}
                  </div>
                  <h3 className="mb-2 font-headline text-xl font-bold">{step.title}</h3>
                  <p className="text-foreground/80">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="w-full border-t bg-card py-16 md:py-24">
          <div className="container mx-auto grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Ready to Join the Green Revolution?
              </h2>
              <p className="mx-auto max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Become a Ride Share member today and start making a difference with every trip.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <Button asChild size="lg" className="w-full font-semibold">
                <Link href="/signup">
                  Sign Up Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
