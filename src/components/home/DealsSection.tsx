import { Link } from 'react-router-dom';
import { ArrowRight, Percent } from 'lucide-react';
import { PhoneCard } from '@/components/shared/PhoneCard';
import { useDealProducts } from '@/hooks/useProducts';
import { Skeleton } from '@/components/ui/skeleton';

export function DealsSection() {
  const { data: deals, isLoading } = useDealProducts();

  if (isLoading) {
    return (
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-12">
            <Skeleton className="h-10 w-48 mb-2" />
            <Skeleton className="h-5 w-72" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-96" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!deals || deals.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-offer/10 flex items-center justify-center">
              <Percent className="w-6 h-6 text-offer" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Hot Deals
              </h2>
              <p className="mt-1 text-muted-foreground">
                Limited time offers you don't want to miss
              </p>
            </div>
          </div>
          <Link
            to="/deals"
            className="text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all text-muted-foreground hover:text-foreground"
          >
            View All Deals
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {deals.map((phone, index) => (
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
