import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, SlidersHorizontal } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { PhoneCard } from '@/components/shared/PhoneCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { useProducts, useProductsByBrand } from '@/hooks/useProducts';
import { useBrandByName } from '@/hooks/useBrands';

type SortOption = 'price-high' | 'price-low' | 'newest' | 'popular';

const BrandPage = () => {
  const { brandId } = useParams<{ brandId: string }>();
  const [sortBy, setSortBy] = useState<SortOption>('price-high');
  const [selectedStorage, setSelectedStorage] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const isAllBrands = brandId === 'all' || !brandId;
  
  // Fetch brand by name (brandId is the brand name from URL)
  const { data: brand, isLoading: brandLoading } = useBrandByName(isAllBrands ? '' : brandId || '');
  
  // Fetch products - either all or by brand
  const { data: allProducts, isLoading: allProductsLoading } = useProducts();
  const { data: brandProducts, isLoading: brandProductsLoading } = useProductsByBrand(brand?.id || '');

  const isLoading = isAllBrands ? allProductsLoading : (brandLoading || brandProductsLoading);
  const products = isAllBrands ? allProducts : brandProducts;

  const storageOptions = useMemo(() => {
    if (!products) return [];
    const storages = new Set(products.map((p) => p.storage).filter(Boolean));
    return Array.from(storages) as string[];
  }, [products]);

  const filteredAndSortedPhones = useMemo(() => {
    if (!products) return [];
    
    let result = [...products];

    // Filter by storage
    if (selectedStorage.length > 0) {
      result = result.filter((p) => p.storage && selectedStorage.includes(p.storage));
    }

    // Sort
    switch (sortBy) {
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.is_new ? 1 : 0) - (a.is_new ? 1 : 0));
        break;
      case 'popular':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
    }

    return result;
  }, [products, sortBy, selectedStorage]);

  const toggleStorage = (storage: string) => {
    setSelectedStorage((prev) =>
      prev.includes(storage)
        ? prev.filter((s) => s !== storage)
        : [...prev, storage]
    );
  };

  const clearFilters = () => {
    setSelectedStorage([]);
  };

  const activeFiltersCount = selectedStorage.length;

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 sm:px-6 py-8">
          <Skeleton className="h-6 w-48 mb-8" />
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-5 w-32 mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-96" />
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronLeft className="w-4 h-4 rotate-180" />
          <Link to="/brands" className="hover:text-foreground transition-colors">
            Brands
          </Link>
          {brand && (
            <>
              <ChevronLeft className="w-4 h-4 rotate-180" />
              <span className="text-foreground">{brand.name}</span>
            </>
          )}
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {brand ? `${brand.name} Phones` : 'All Phones'}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {filteredAndSortedPhones.length} products found
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border">
          {/* Sort */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Select
              value={sortBy}
              onValueChange={(value: SortOption) => setSortBy(value)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Filter Button */}
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="default" className="ml-1">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-8">
                {/* Storage */}
                {storageOptions.length > 0 && (
                  <div>
                    <h3 className="font-medium mb-4">Storage</h3>
                    <div className="space-y-3">
                      {storageOptions.map((storage) => (
                        <div key={storage} className="flex items-center gap-3">
                          <Checkbox
                            id={`storage-${storage}`}
                            checked={selectedStorage.includes(storage)}
                            onCheckedChange={() => toggleStorage(storage)}
                          />
                          <Label htmlFor={`storage-${storage}`}>{storage}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Clear Filters */}
                {activeFiltersCount > 0 && (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={clearFilters}
                  >
                    Clear All Filters
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Products Grid */}
        {filteredAndSortedPhones.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedPhones.map((phone, index) => (
              <div
                key={phone.id}
                className="animate-fade-in-up opacity-0"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <PhoneCard phone={phone} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">
              No phones match your filters.
            </p>
            <Button variant="outline" className="mt-4" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default BrandPage;
