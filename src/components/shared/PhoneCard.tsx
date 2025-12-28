import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/hooks/useProducts';

interface PhoneCardProps {
  phone: Product;
  className?: string;
}

export function PhoneCard({ phone, className }: PhoneCardProps) {
  // Determine availability based on product data (you can add availability field later)
  const availability = 'in-stock' as const;
  
  const availabilityBadge = {
    'in-stock': { variant: 'available' as const, text: 'In Stock' },
    'limited': { variant: 'limited' as const, text: 'Limited Stock' },
    'out-of-stock': { variant: 'out-of-stock' as const, text: 'Out of Stock' },
  };

  const { variant, text } = availabilityBadge[availability];
  const brandName = phone.brand?.name || 'Unknown';

  return (
    <Link to={`/phone/${phone.id}`} className={className}>
      <Card variant="product" className="overflow-hidden h-full">
        {/* Image Container */}
        <div className="relative aspect-square bg-secondary/50 overflow-hidden">
          <img
            src={phone.image || '/placeholder.svg'}
            alt={phone.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {phone.is_new && (
              <Badge variant="default" className="text-xs">New</Badge>
            )}
            {phone.is_deal && phone.discount && (
              <Badge variant="offer" className="text-xs">
                -{phone.discount}%
              </Badge>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5">
          {/* Brand */}
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {brandName}
          </p>

          {/* Name */}
          <h3 className="font-semibold text-base sm:text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
            {phone.name}
          </h3>

          {/* Specs */}
          <p className="text-sm text-muted-foreground mb-3">
            {phone.storage || 'N/A'} • {phone.specifications?.ram || 'N/A'} RAM
          </p>

          {/* Price & Availability */}
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg sm:text-xl font-bold">
                  ₹{phone.price.toLocaleString('en-IN')}
                </span>
                {phone.original_price && (
                  <span className="text-sm text-muted-foreground line-through">
                    ₹{phone.original_price.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </div>
            <Badge variant={variant} className="text-xs shrink-0">
              {text}
            </Badge>
          </div>
        </div>
      </Card>
    </Link>
  );
}
