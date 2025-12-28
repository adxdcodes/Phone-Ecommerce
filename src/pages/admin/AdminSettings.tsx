import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, Palette, LogOut, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminSettings = () => {
  const { theme, setTheme, themes } = useTheme();
  const { signOut, user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin/login");
  };

  const getThemePreviewColors = (themeName: string) => {
    switch (themeName) {
      case "light":
        return { bg: "bg-white", primary: "bg-black", accent: "bg-gray-200" };
      case "dark":
        return {
          bg: "bg-gray-900",
          primary: "bg-white",
          accent: "bg-gray-700",
        };
      case "ocean":
        return {
          bg: "bg-blue-50",
          primary: "bg-blue-500",
          accent: "bg-cyan-400",
        };
      case "sunset":
        return {
          bg: "bg-orange-50",
          primary: "bg-pink-500",
          accent: "bg-orange-400",
        };
      case "forest":
        return {
          bg: "bg-green-50",
          primary: "bg-green-600",
          accent: "bg-teal-500",
        };
      case "purple":
        return {
          bg: "bg-purple-50",
          primary: "bg-purple-600",
          accent: "bg-purple-400",
        };
      case "rose":
        return {
          bg: "bg-pink-50",
          primary: "bg-rose-500",
          accent: "bg-amber-300",
        };
      case "cyberpunk":
        return {
          bg: "bg-gray-900",
          primary: "bg-fuchsia-500",
          accent: "bg-cyan-400",
        };
      default:
        return { bg: "bg-white", primary: "bg-black", accent: "bg-gray-200" };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/admin/dashboard")}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Admin Settings</h1>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
            </div>
            <Button
              variant="destructive"
              onClick={handleSignOut}
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 py-8 max-w-5xl">
        {/* Theme Settings */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Palette className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle>Admin Panel Theme</CardTitle>
                <CardDescription>
                  Choose a theme for your admin interface
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {themes.map((themeOption) => {
                const isActive = theme === themeOption.value;
                const colors = getThemePreviewColors(themeOption.value);

                return (
                  <button
                    key={themeOption.value}
                    onClick={() => setTheme(themeOption.value)}
                    className={`
                      relative p-4 rounded-xl border-2 transition-all duration-200
                      hover:scale-105 hover:shadow-md
                      ${
                        isActive
                          ? "border-primary shadow-lg ring-2 ring-primary/20"
                          : "border-border hover:border-primary/50"
                      }
                    `}
                  >
                    {/* Theme Preview */}
                    <div className="mb-3 h-16 rounded-lg overflow-hidden flex gap-1">
                      <div className={`flex-1 ${colors.bg}`} />
                      <div className={`w-8 ${colors.primary}`} />
                      <div className={`w-6 ${colors.accent}`} />
                    </div>

                    {/* Theme Info */}
                    <div className="text-left">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-sm">
                          {themeOption.label}
                        </h3>
                        {isActive && (
                          <div className="bg-primary text-primary-foreground rounded-full p-1">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {themeOption.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Navigation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => navigate("/admin/dashboard")}
              >
                Dashboard
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => navigate("/admin/products")}
              >
                Products
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => navigate("/admin/brands")}
              >
                Brands
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => navigate("/admin/offers")}
              >
                Offers
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Account</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-1">Logged in as</p>
                <p className="text-sm text-muted-foreground truncate">
                  {user?.email || "Admin"}
                </p>
              </div>
              <Button
                variant="destructive"
                className="w-full gap-2"
                onClick={handleSignOut}
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
