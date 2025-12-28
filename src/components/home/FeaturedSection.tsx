import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PhoneCard } from '@/components/shared/PhoneCard';
import { useFeaturedProducts } from '@/hooks/useProducts';
import { Skeleton } from '@/components/ui/skeleton';

export function FeaturedSection() {
  const { data: featured, isLoading } = useFeaturedProducts();

  if (isLoading) {
    return (
      <section className="py-16 sm:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-12">
            <Skeleton className="h-10 w-48 mb-2" />
            <Skeleton className="h-5 w-72" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-96" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!featured || featured.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              Featured Phones
            </h2>
            <p className="mt-2 text-muted-foreground">
              Our handpicked selection of premium devices
            </p>
          </div>
          <Link
            to="/brands"
            className="text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all text-muted-foreground hover:text-foreground"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Phones Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.slice(0, 6).map((phone, index) => (
            <div
              key={phone.id}
              className="animate-fade-in-up opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PhoneCard phone={phone} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
