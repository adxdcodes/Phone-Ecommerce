import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LayoutDashboard, ArrowLeft, Plus, X, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useBrands } from "@/hooks/useBrands";
import {
  useProduct,
  useCreateProduct,
  useUpdateProduct,
} from "@/hooks/useProducts";
import { useAuth } from "@/contexts/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";
import { ImageUpload } from "@/components/ui/image-upload";

const AdminProductForm = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signOut } = useAuth();
  const { data: brands = [], isLoading: brandsLoading } = useBrands();
  const { data: existingProduct, isLoading: productLoading } = useProduct(
    productId || ""
  );
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const isEditing = !!productId;
  const isLoading = brandsLoading || (isEditing && productLoading);

  const [formData, setFormData] = useState({
    name: "",
    brand_id: "",
    price: "",
    original_price: "",
    storage: "",
    color: "",
    image: "",
    description: "",
    is_new: false,
    is_deal: false,
  });
  const [features, setFeatures] = useState<string[]>([""]);
  const [specifications, setSpecifications] = useState({
    // Display
    display_size: "",
    display_type: "",
    resolution: "",
    refresh_rate: "",
    // Camera
    rear_camera: "",
    front_camera: "",
    video_recording: "",
    // Performance
    processor: "",
    ram: "",
    chipset: "",
    // Battery
    battery_capacity: "",
    charging: "",
    // Network & Connectivity
    network: "",
    sim: "",
    wifi: "",
    bluetooth: "",
    // OS & Software
    os: "",
    ui: "",
    // Additional
    weight: "",
    dimensions: "",
    build_material: "",
    water_resistance: "",
    sensors: "",
  });

  useEffect(() => {
    if (existingProduct) {
      setFormData({
        name: existingProduct.name,
        brand_id: existingProduct.brand_id || "",
        price: existingProduct.price.toString(),
        original_price: existingProduct.original_price?.toString() || "",
        storage: existingProduct.storage || "",
        color: existingProduct.color || "",
        image: existingProduct.image || "",
        description: existingProduct.description || "",
        is_new: existingProduct.is_new,
        is_deal: existingProduct.is_deal,
      });
      setFeatures(
        existingProduct.features?.length ? existingProduct.features : [""]
      );

      // Load specifications
      const specs = (existingProduct.specifications as any) || {};
      setSpecifications({
        display_size: specs.display_size || "",
        display_type: specs.display_type || "",
        resolution: specs.resolution || "",
        refresh_rate: specs.refresh_rate || "",
        rear_camera: specs.rear_camera || "",
        front_camera: specs.front_camera || "",
        video_recording: specs.video_recording || "",
        processor: specs.processor || "",
        ram: specs.ram || "",
        chipset: specs.chipset || "",
        battery_capacity: specs.battery_capacity || "",
        charging: specs.charging || "",
        network: specs.network || "",
        sim: specs.sim || "",
        wifi: specs.wifi || "",
        bluetooth: specs.bluetooth || "",
        os: specs.os || "",
        ui: specs.ui || "",
        weight: specs.weight || "",
        dimensions: specs.dimensions || "",
        build_material: specs.build_material || "",
        water_resistance: specs.water_resistance || "",
        sensors: specs.sensors || "",
      });
    }
  }, [existingProduct]);

  const handleAddFeature = () => {
    setFeatures([...features, ""]);
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.price) {
      toast({
        title: "Validation error",
        description: "Name and price are required.",
        variant: "destructive",
      });
      return;
    }

    // Filter out empty specifications
    const cleanedSpecs: any = {};
    Object.entries(specifications).forEach(([key, value]) => {
      if (value && value.trim()) {
        cleanedSpecs[key] = value.trim();
      }
    });

    const productData = {
      name: formData.name,
      brand_id: formData.brand_id || null,
      price: parseFloat(formData.price),
      original_price: formData.original_price
        ? parseFloat(formData.original_price)
        : null,
      storage: formData.storage || null,
      color: formData.color || null,
      image: formData.image || null,
      images: null,
      description: formData.description || null,
      specifications: cleanedSpecs,
      features: features.filter((f) => f.trim()),
      is_new: formData.is_new,
      is_deal: formData.is_deal,
      discount: null,
      rating: 0,
      reviews: 0,
    };

    try {
      if (isEditing) {
        await updateProduct.mutateAsync({ id: productId!, ...productData });
        toast({
          title: "Product updated!",
          description: "The product has been updated successfully.",
        });
      } else {
        await createProduct.mutateAsync(productData);
        toast({
          title: "Product created!",
          description: "The product has been added to your catalog.",
        });
      }
      navigate("/admin/products");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save product.",
        variant: "destructive",
      });
    }
  };

  const handleLogout = async () => {
    await signOut();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary/30">
        <header className="bg-background border-b border-border sticky top-0 z-50">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-16">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-8 w-24" />
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 sm:px-6 py-8 max-w-4xl">
          <Skeleton className="h-8 w-40 mb-6" />
          <Card className="p-6">
            <Skeleton className="h-6 w-48 mb-6" />
            <div className="grid grid-cols-2 gap-6">
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
            </div>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <header className="bg-background border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Link to="/admin/dashboard">
                <LayoutDashboard className="w-6 h-6" />
              </Link>
              <span className="font-bold text-lg">
                {isEditing ? "Edit Product" : "Add Product"}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  View Store
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 py-8 max-w-4xl">
        {/* Back Button */}
        <Link
          to="/admin/products"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <Card variant="elevated" className="p-6">
            <h2 className="text-lg font-semibold mb-6">Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Product Name *</Label>
                <Input
                  id="name"
                  placeholder="iPhone 15 Pro Max"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Select
                  value={formData.brand_id}
                  onValueChange={(value) =>
                    setFormData({ ...formData, brand_id: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.map((brand) => (
                      <SelectItem key={brand.id} value={brand.id}>
                        {brand.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (₹) *</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="99999"
                  min="0"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="originalPrice">Original Price (₹)</Label>
                <Input
                  id="originalPrice"
                  type="number"
                  placeholder="109999"
                  min="0"
                  value={formData.original_price}
                  onChange={(e) =>
                    setFormData({ ...formData, original_price: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="storage">Storage</Label>
                <Input
                  id="storage"
                  placeholder="256GB"
                  value={formData.storage}
                  onChange={(e) =>
                    setFormData({ ...formData, storage: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <Input
                  id="color"
                  placeholder="Black"
                  value={formData.color}
                  onChange={(e) =>
                    setFormData({ ...formData, color: e.target.value })
                  }
                />
              </div>
            </div>
          </Card>

          {/* Images */}
          <Card variant="elevated" className="p-6">
            <h2 className="text-lg font-semibold mb-6">Product Image</h2>
            <ImageUpload
              value={formData.image}
              onChange={(url) => setFormData({ ...formData, image: url })}
              bucket="products"
              folder="images"
              label="Upload Product Image"
              description="Click to upload a product image (recommended size: 800x800px)"
            />
          </Card>

          {/* Description */}
          <Card variant="elevated" className="p-6">
            <h2 className="text-lg font-semibold mb-6">Description</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="description">Product Description</Label>
                <Textarea
                  id="description"
                  placeholder="Enter product description..."
                  rows={4}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Key Features</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleAddFeature}
                    className="gap-1"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </Button>
                </div>
                <div className="space-y-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input
                        value={feature}
                        onChange={(e) =>
                          handleFeatureChange(index, e.target.value)
                        }
                        placeholder={`Feature ${index + 1}`}
                      />
                      {features.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleRemoveFeature(index)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Specifications */}
          <Card variant="elevated" className="p-6">
            <h2 className="text-lg font-semibold mb-6">
              Technical Specifications
            </h2>
            <div className="space-y-6">
              {/* Display */}
              <div>
                <h3 className="font-medium mb-4 text-sm text-muted-foreground">
                  Display
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="display_size">Display Size</Label>
                    <Input
                      id="display_size"
                      placeholder="6.7 inches"
                      value={specifications.display_size}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          display_size: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="display_type">Display Type</Label>
                    <Input
                      id="display_type"
                      placeholder="LTPO Super Retina XDR OLED"
                      value={specifications.display_type}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          display_type: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="resolution">Resolution</Label>
                    <Input
                      id="resolution"
                      placeholder="2796 x 1290 pixels"
                      value={specifications.resolution}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          resolution: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="refresh_rate">Refresh Rate</Label>
                    <Input
                      id="refresh_rate"
                      placeholder="120Hz"
                      value={specifications.refresh_rate}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          refresh_rate: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Camera */}
              <div>
                <h3 className="font-medium mb-4 text-sm text-muted-foreground">
                  Camera
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rear_camera">Rear Camera</Label>
                    <Input
                      id="rear_camera"
                      placeholder="48MP + 12MP + 12MP"
                      value={specifications.rear_camera}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          rear_camera: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="front_camera">Front Camera</Label>
                    <Input
                      id="front_camera"
                      placeholder="12MP TrueDepth"
                      value={specifications.front_camera}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          front_camera: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="video_recording">Video Recording</Label>
                    <Input
                      id="video_recording"
                      placeholder="4K@60fps, ProRes, Cinematic mode"
                      value={specifications.video_recording}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          video_recording: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Performance */}
              <div>
                <h3 className="font-medium mb-4 text-sm text-muted-foreground">
                  Performance
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="processor">Processor</Label>
                    <Input
                      id="processor"
                      placeholder="A17 Pro"
                      value={specifications.processor}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          processor: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ram">RAM</Label>
                    <Input
                      id="ram"
                      placeholder="8GB"
                      value={specifications.ram}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          ram: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="chipset">Chipset</Label>
                    <Input
                      id="chipset"
                      placeholder="Apple A17 Pro (3 nm)"
                      value={specifications.chipset}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          chipset: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Battery */}
              <div>
                <h3 className="font-medium mb-4 text-sm text-muted-foreground">
                  Battery
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="battery_capacity">Battery Capacity</Label>
                    <Input
                      id="battery_capacity"
                      placeholder="4422 mAh"
                      value={specifications.battery_capacity}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          battery_capacity: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="charging">Charging</Label>
                    <Input
                      id="charging"
                      placeholder="27W wired, 15W MagSafe wireless"
                      value={specifications.charging}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          charging: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Network & Connectivity */}
              <div>
                <h3 className="font-medium mb-4 text-sm text-muted-foreground">
                  Network & Connectivity
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="network">Network</Label>
                    <Input
                      id="network"
                      placeholder="5G, 4G LTE"
                      value={specifications.network}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          network: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sim">SIM</Label>
                    <Input
                      id="sim"
                      placeholder="Dual SIM (nano-SIM and eSIM)"
                      value={specifications.sim}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          sim: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="wifi">Wi-Fi</Label>
                    <Input
                      id="wifi"
                      placeholder="Wi-Fi 6E (802.11ax)"
                      value={specifications.wifi}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          wifi: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bluetooth">Bluetooth</Label>
                    <Input
                      id="bluetooth"
                      placeholder="5.3"
                      value={specifications.bluetooth}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          bluetooth: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* OS & Software */}
              <div>
                <h3 className="font-medium mb-4 text-sm text-muted-foreground">
                  Operating System
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="os">OS</Label>
                    <Input
                      id="os"
                      placeholder="iOS 17"
                      value={specifications.os}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          os: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ui">UI</Label>
                    <Input
                      id="ui"
                      placeholder="iOS UI"
                      value={specifications.ui}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          ui: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Additional Specs */}
              <div>
                <h3 className="font-medium mb-4 text-sm text-muted-foreground">
                  Additional Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight</Label>
                    <Input
                      id="weight"
                      placeholder="221g"
                      value={specifications.weight}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          weight: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dimensions">Dimensions</Label>
                    <Input
                      id="dimensions"
                      placeholder="159.9 x 76.7 x 8.25 mm"
                      value={specifications.dimensions}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          dimensions: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="build_material">Build Material</Label>
                    <Input
                      id="build_material"
                      placeholder="Titanium frame, Ceramic Shield glass"
                      value={specifications.build_material}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          build_material: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="water_resistance">Water Resistance</Label>
                    <Input
                      id="water_resistance"
                      placeholder="IP68 (6m for 30 min)"
                      value={specifications.water_resistance}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          water_resistance: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="sensors">Sensors</Label>
                    <Input
                      id="sensors"
                      placeholder="Face ID, LiDAR, Accelerometer, Gyro, Compass, Barometer"
                      value={specifications.sensors}
                      onChange={(e) =>
                        setSpecifications({
                          ...specifications,
                          sensors: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Flags */}
          <Card variant="elevated" className="p-6">
            <h2 className="text-lg font-semibold mb-6">Additional Options</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="isNew">Mark as New</Label>
                  <p className="text-sm text-muted-foreground">
                    Display "New" badge on the product
                  </p>
                </div>
                <Switch
                  id="isNew"
                  checked={formData.is_new}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, is_new: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="isDeal">Has Deal</Label>
                  <p className="text-sm text-muted-foreground">
                    Show in deals section
                  </p>
                </div>
                <Switch
                  id="isDeal"
                  checked={formData.is_deal}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, is_deal: checked })
                  }
                />
              </div>
            </div>
          </Card>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4">
            <Link to="/admin/products">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              variant="hero"
              disabled={createProduct.isPending || updateProduct.isPending}
            >
              {createProduct.isPending || updateProduct.isPending
                ? "Saving..."
                : isEditing
                ? "Update Product"
                : "Create Product"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default AdminProductForm;
