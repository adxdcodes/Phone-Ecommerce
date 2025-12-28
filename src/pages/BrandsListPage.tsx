import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Card } from "@/components/ui/card";
import { useBrands } from "@/hooks/useBrands";
import { Skeleton } from "@/components/ui/skeleton";

const BrandsListPage = () => {
  const { data: brands, isLoading } = useBrands();

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            All Brands
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore smartphones from the world's leading manufacturers
          </p>
        </div>

        {/* Brands Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-24" />
            ))}
          </div>
        ) : brands && brands.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand, index) => (
              <Link key={brand.id} to={`/brand/${brand.name.toLowerCase()}`}>
                <Card
                  variant="interactive"
                  className={`p-8 hover:bg-secondary/80 animate-fade-in-up opacity-0 group`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {brand.logo &&
                      (brand.logo.startsWith("http://") ||
                        brand.logo.startsWith("https://")) ? (
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex items-center justify-center flex-shrink-0">
                          <img
                            src={brand.logo}
                            alt={brand.name}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              const target = e.currentTarget;
                              target.style.display = "none";
                              const fallback = document.createElement("div");
                              fallback.className = "text-5xl";
                              fallback.textContent = "📱";
                              target.parentElement?.appendChild(fallback);
                            }}
                          />
                        </div>
                      ) : (
                        <div className="text-5xl">{brand.logo || "📱"}</div>
                      )}
                      <div>
                        <h2 className="text-xl font-semibold">{brand.name}</h2>
                        <p className="text-muted-foreground">
                          {brand.product_count || 0} phones available
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No brands available at the moment.
            </p>
          </div>
        )}

        {/* View All Phones */}
        <div className="mt-12 text-center">
          <Link to="/brand/all">
            <Card
              variant="featured"
              className="inline-flex items-center gap-3 px-8 py-4 cursor-pointer hover:bg-secondary/80 transition-colors"
            >
              <span className="font-semibold">View All Phones</span>
              <ArrowRight className="w-5 h-5" />
            </Card>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default BrandsListPage;
