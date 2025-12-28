import { Percent } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { PhoneCard } from '@/components/shared/PhoneCard';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Skeleton } from '@/components/ui/skeleton';
import { Product } from '@/hooks/useProducts';

const DealsPage = () => {
  const { data: deals, isLoading } = useQuery({
    queryKey: ['products', 'deals', 'all'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*, brand:brands(*)')
        .eq('is_deal', true)
        .order('discount', { ascending: false });
      
      if (error) throw error;
      return data as Product[];
    },
  });

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="w-16 h-16 mx-auto bg-offer/10 rounded-2xl flex items-center justify-center mb-6">
            <Percent className="w-8 h-8 text-offer" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Hot Deals
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Limited time offers on premium smartphones. Don't miss out on these
            amazing discounts!
          </p>
        </div>

        {/* Deals Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-96" />
            ))}
          </div>
        ) : deals && deals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No active deals at the moment. Check back soon!
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default DealsPage;
