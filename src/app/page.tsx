import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="relative h-full flex flex-col items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover animate-in fade-in duration-1000"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="relative z-10 flex flex-col items-center text-center text-primary-foreground p-4">
        <h1 className="font-headline text-4xl md:text-6xl font-bold drop-shadow-md animate-in fade-in slide-in-from-bottom-4 duration-1000">
          FoodConnect
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl drop-shadow animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-200">
          Connecting surplus food with those who need it most. Reduce waste, fight
          hunger, and build a stronger community.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-in fade-in zoom-in-95 duration-1000 delay-400">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/donate">
              Donate Food <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/donations">View Donations</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
