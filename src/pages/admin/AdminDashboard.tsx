import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Smartphone,
  Tags,
  Percent,
  Plus,
  Package,
  DollarSign,
  LogOut,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProducts } from "@/hooks/useProducts";
import { useBrands } from "@/hooks/useBrands";
import { useOffers } from "@/hooks/useOffers";
import { useAuth } from "@/contexts/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";

const AdminDashboard = () => {
  const { signOut, user } = useAuth();
  const { data: products = [], isLoading: productsLoading } = useProducts();
  const { data: brands = [], isLoading: brandsLoading } = useBrands();
  const { data: offers = [], isLoading: offersLoading } = useOffers();

  const isLoading = productsLoading || brandsLoading || offersLoading;

  const stats = [
    {
      title: "Total Products",
      value: products.length.toString(),
      icon: Package,
      change: "+3 this week",
    },
    {
      title: "Active Brands",
      value: brands.length.toString(),
      icon: Tags,
      change: "All active",
    },
    {
      title: "Active Offers",
      value: offers.filter((o) => o.is_active).length.toString(),
      icon: Percent,
      change: `${offers.length} total`,
    },
    {
      title: "Avg. Price",
      value:
        products.length > 0
          ? `₹${Math.round(
              products.reduce((a, b) => a + Number(b.price), 0) /
                products.length
            ).toLocaleString("en-IN")}`
          : "₹0",
      icon: DollarSign,
      change: "+5% vs last month",
    },
  ];

  const quickActions = [
    {
      title: "Add New Product",
      description: "Add a new phone to the catalog",
      icon: Plus,
      href: "/admin/products/new",
      color: "bg-primary text-primary-foreground",
    },
    {
      title: "Manage Products",
      description: "Edit or remove existing products",
      icon: Smartphone,
      href: "/admin/products",
      color: "bg-secondary text-secondary-foreground",
    },
    {
      title: "Manage Brands",
      description: "Add or edit brand categories",
      icon: Tags,
      href: "/admin/brands",
      color: "bg-secondary text-secondary-foreground",
    },
    {
      title: "Manage Offers",
      description: "Create and manage promotions",
      icon: Percent,
      href: "/admin/offers",
      color: "bg-secondary text-secondary-foreground",
    },
  ];

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <header className="bg-background border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="w-6 h-6" />
              <span className="font-bold text-lg">Admin Panel</span>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  View Store
                </Button>
              </Link>
              <Link to="/admin/settings">
                <Button variant="ghost" size="icon">
                  <Settings className="w-4 h-4" />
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

      <main className="container mx-auto px-4 sm:px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold">
            Welcome back, Admin
          </h1>
          <p className="text-muted-foreground mt-1">
            {user?.email} - Here's what's happening with your store today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card
              key={stat.title}
              variant="elevated"
              className="animate-fade-in-up opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="w-5 h-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <Skeleton className="h-8 w-20" />
                ) : (
                  <div className="text-2xl font-bold">{stat.value}</div>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link key={action.title} to={action.href}>
                <Card
                  variant="interactive"
                  className={`p-6 h-full animate-fade-in-up opacity-0`}
                  style={{ animationDelay: `${(index + 4) * 0.1}s` }}
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center mb-4`}
                  >
                    <action.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-1">{action.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {action.description}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Products */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Products</h2>
            <Link to="/admin/products">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </div>
          <Card variant="elevated">
            <div className="divide-y divide-border">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-4 p-4">
                    <Skeleton className="w-12 h-12 rounded-lg" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-40 mb-2" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                ))
              ) : products.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  No products yet. Add your first product to get started.
                </div>
              ) : (
                products.slice(0, 5).map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors"
                  >
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-12 h-12 rounded-lg object-cover bg-secondary"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {product.storage} • ₹
                        {Number(product.price).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          product.is_new ? "bg-success" : "bg-muted"
                        }`}
                      />
                      <span className="text-sm text-muted-foreground">
                        {product.is_new ? "New" : "Regular"}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
