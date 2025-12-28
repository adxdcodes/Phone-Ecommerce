import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ChevronLeft,
  Check,
  Truck,
  Shield,
  RefreshCw,
  Monitor,
  Camera,
  Cpu,
  Battery,
  Wifi,
  Smartphone,
  Info,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useProduct } from "@/hooks/useProducts";
import { useBrand } from "@/hooks/useBrands";

const PhoneDetailPage = () => {
  const { phoneId } = useParams<{ phoneId: string }>();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const { data: phone, isLoading: phoneLoading } = useProduct(phoneId || "");
  const { data: brand, isLoading: brandLoading } = useBrand(
    phone?.brand_id || ""
  );

  const isLoading = phoneLoading || brandLoading;

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 sm:px-6 py-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <Skeleton className="aspect-square rounded-3xl" />
            <div className="space-y-6">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-8 w-1/2" />
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-20 rounded-xl" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!phone) {
    return (
      <Layout>
        <div className="container mx-auto px-4 sm:px-6 py-16 text-center">
          <h1 className="text-2xl font-bold">Phone not found</h1>
          <Link to="/brands">
            <Button variant="outline" className="mt-4">
              Browse All Phones
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const images = phone.images?.length
    ? phone.images
    : phone.image
    ? [phone.image]
    : ["/placeholder.svg"];
  const specifications = (phone.specifications as any) || {};
  const features = phone.features || [];

  // Organize specifications by category
  const specCategories = {
    display: {
      icon: Monitor,
      title: "Display",
      specs: {
        "Display Size": specifications.display_size,
        "Display Type": specifications.display_type,
        Resolution: specifications.resolution,
        "Refresh Rate": specifications.refresh_rate,
      },
    },
    camera: {
      icon: Camera,
      title: "Camera",
      specs: {
        "Rear Camera": specifications.rear_camera,
        "Front Camera": specifications.front_camera,
        "Video Recording": specifications.video_recording,
      },
    },
    performance: {
      icon: Cpu,
      title: "Performance",
      specs: {
        Processor: specifications.processor,
        RAM: specifications.ram,
        Storage: phone.storage,
        Chipset: specifications.chipset,
      },
    },
    battery: {
      icon: Battery,
      title: "Battery",
      specs: {
        Capacity: specifications.battery_capacity,
        Charging: specifications.charging,
      },
    },
    connectivity: {
      icon: Wifi,
      title: "Connectivity",
      specs: {
        Network: specifications.network,
        SIM: specifications.sim,
        "Wi-Fi": specifications.wifi,
        Bluetooth: specifications.bluetooth,
      },
    },
    software: {
      icon: Smartphone,
      title: "Software",
      specs: {
        OS: specifications.os,
        UI: specifications.ui,
      },
    },
    design: {
      icon: Info,
      title: "Design & Build",
      specs: {
        Weight: specifications.weight,
        Dimensions: specifications.dimensions,
        "Build Material": specifications.build_material,
        "Water Resistance": specifications.water_resistance,
        Color: phone.color,
        Sensors: specifications.sensors,
      },
    },
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronLeft className="w-4 h-4 rotate-180" />
          <Link
            to="/brands"
            className="hover:text-foreground transition-colors"
          >
            Brands
          </Link>
          <ChevronLeft className="w-4 h-4 rotate-180" />
          {brand && (
            <>
              <Link
                to={`/brand/${brand.id}`}
                className="hover:text-foreground transition-colors"
              >
                {brand.name}
              </Link>
              <ChevronLeft className="w-4 h-4 rotate-180" />
            </>
          )}
          <span className="text-foreground truncate">{phone.name}</span>
        </div>

        {/* Product Section */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-secondary/50 rounded-3xl overflow-hidden">
              <img
                src={images[selectedImageIndex]}
                alt={phone.name}
                className="w-full h-full object-cover animate-fade-in"
              />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index
                        ? "border-primary"
                        : "border-transparent hover:border-border"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${phone.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                {phone.is_new && <Badge variant="default">New</Badge>}
                {phone.is_deal && phone.discount && (
                  <Badge variant="destructive">-{phone.discount}% Off</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">
                {brand?.name}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                {phone.name}
              </h1>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-bold">
                ₹{phone.price.toLocaleString("en-IN")}
              </span>
              {phone.original_price && (
                <span className="text-xl text-muted-foreground line-through">
                  ₹{phone.original_price.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-4">
              {phone.storage && (
                <div className="bg-secondary/50 rounded-xl p-4">
                  <p className="text-xs text-muted-foreground mb-1">Storage</p>
                  <p className="font-medium">{phone.storage}</p>
                </div>
              )}
              {phone.color && (
                <div className="bg-secondary/50 rounded-xl p-4">
                  <p className="text-xs text-muted-foreground mb-1">Color</p>
                  <p className="font-medium">{phone.color}</p>
                </div>
              )}
            </div>

            {/* Description */}
            {phone.description && (
              <p className="text-muted-foreground leading-relaxed">
                {phone.description}
              </p>
            )}

            <Separator />

            {/* Features/Highlights */}
            {features.length > 0 && (
              <>
                <div>
                  <h3 className="font-semibold mb-4">Key Highlights</h3>
                  <ul className="space-y-3">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Separator />
              </>
            )}

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Truck, label: "Free Shipping" },
                { icon: Shield, label: "1 Year Warranty" },
                { icon: RefreshCw, label: "30-Day Returns" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="text-center">
                  <div className="w-10 h-10 mx-auto bg-secondary rounded-full flex items-center justify-center mb-2">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="specs" className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
              <TabsTrigger value="specs">Full Specifications</TabsTrigger>
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="features">Key Features</TabsTrigger>
            </TabsList>

            {/* Full Specifications Tab */}
            <TabsContent value="specs" className="mt-6">
              <div className="grid gap-6">
                {Object.entries(specCategories).map(([key, category]) => {
                  // Filter out empty specs
                  const validSpecs = Object.entries(category.specs).filter(
                    ([_, value]) => value
                  );

                  if (validSpecs.length === 0) return null;

                  const Icon = category.icon;

                  return (
                    <Card key={key} className="p-6 shadow-soft">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">
                          {category.title}
                        </h3>
                      </div>
                      <div className="grid gap-3">
                        {validSpecs.map(([label, value]) => (
                          <div
                            key={label}
                            className="flex justify-between items-start py-2 border-b border-border last:border-0"
                          >
                            <span className="text-muted-foreground font-medium">
                              {label}
                            </span>
                            <span className="text-foreground text-right font-medium max-w-[60%]">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </Card>
                  );
                })}

                {Object.values(specCategories).every((cat) =>
                  Object.values(cat.specs).every((v) => !v)
                ) && (
                  <Card className="p-8 text-center">
                    <p className="text-muted-foreground">
                      No detailed specifications available for this product.
                    </p>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* Description Tab */}
            <TabsContent value="description" className="mt-6">
              <Card className="p-6 shadow-soft">
                {phone.description ? (
                  <div className="prose prose-gray dark:prose-invert max-w-none">
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                      {phone.description}
                    </p>
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    No description available for this product.
                  </p>
                )}
              </Card>
            </TabsContent>

            {/* Features Tab */}
            <TabsContent value="features" className="mt-6">
              <Card className="p-6 shadow-soft">
                {features.length > 0 ? (
                  <ul className="space-y-4">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="mt-1 p-1 bg-green-500/10 rounded-full">
                          <Check className="w-4 h-4 text-green-500" />
                        </div>
                        <span className="text-muted-foreground flex-1">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    No features listed for this product.
                  </p>
                )}
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default PhoneDetailPage;
