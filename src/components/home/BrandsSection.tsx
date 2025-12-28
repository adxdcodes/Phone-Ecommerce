import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useBrands } from "@/hooks/useBrands";
import { Skeleton } from "@/components/ui/skeleton";

export function BrandsSection() {
  const { data: brands, isLoading } = useBrands();

  if (isLoading) {
    return (
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-12">
            <Skeleton className="h-10 w-48 mb-2" />
            <Skeleton className="h-5 w-72" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!brands || brands.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              Shop by Brand
            </h2>
            <p className="mt-2 text-muted-foreground">
              Explore phones from the world's leading manufacturers
            </p>
          </div>
          <Link
            to="/brands"
            className="text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all text-muted-foreground hover:text-foreground"
          >
            View All Brands
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {brands.slice(0, 6).map((brand, index) => (
            <Link key={brand.id} to={`/brand/${brand.name.toLowerCase()}`}>
              <Card
                variant="interactive"
                className={`p-6 sm:p-8 text-center hover:bg-secondary/80 animate-fade-in-up opacity-0`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {brand.logo &&
                (brand.logo.startsWith("http://") ||
                  brand.logo.startsWith("https://")) ? (
                  <div className="w-20 h-20 mx-auto mb-4 rounded-lg overflow-hidden flex items-center justify-center">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        const target = e.currentTarget;
                        target.style.display = "none";
                        const fallback = document.createElement("div");
                        fallback.className = "text-4xl sm:text-5xl";
                        fallback.textContent = "📱";
                        target.parentElement?.appendChild(fallback);
                      }}
                    />
                  </div>
                ) : (
                  <div className="text-4xl sm:text-5xl mb-4">
                    {brand.logo || "📱"}
                  </div>
                )}
                <h3 className="font-semibold">{brand.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {brand.product_count || 0} phones
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
