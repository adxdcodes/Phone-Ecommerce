import { Gift, Sparkles, Tag, Zap } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const offers = [
  {
    id: '1',
    title: 'Trade-In Bonus',
    description: 'Get up to ₹40,000 extra when you trade in your old phone',
    icon: RefreshIcon,
    color: 'bg-primary/10 text-primary',
    badge: 'Limited Time',
  },
  {
    id: '2',
    title: 'Student Discount',
    description: '10% off on all phones for students with valid ID',
    icon: Sparkles,
    color: 'bg-success/10 text-success',
    badge: 'Ongoing',
  },
  {
    id: '3',
    title: 'Bundle & Save',
    description: 'Buy phone + accessories and save up to 20%',
    icon: Gift,
    color: 'bg-offer/10 text-offer',
    badge: 'Popular',
  },
  {
    id: '4',
    title: 'Flash Sale Friday',
    description: 'Every Friday, select phones at unbeatable prices',
    icon: Zap,
    color: 'bg-warning/10 text-warning',
    badge: 'Weekly',
  },
];

function RefreshIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </svg>
  );
}

const OffersPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
            <Tag className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Special Offers
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Exclusive promotions and savings on your favorite devices
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer, index) => (
            <Card
              key={offer.id}
              variant="interactive"
              className={`p-8 animate-fade-in-up opacity-0`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${offer.color}`}
                >
                  <offer.icon className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-semibold">{offer.title}</h2>
                    <Badge variant="glass" className="text-xs">
                      {offer.badge}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">{offer.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Terms */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            * Terms and conditions apply. Offers subject to change without
            notice.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default OffersPage;
