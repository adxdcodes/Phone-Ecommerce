import { Layout } from "@/components/layout/Layout";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, Palette } from "lucide-react";

const Settings = () => {
  const { theme, setTheme, themes } = useTheme();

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
    <Layout>
      <div className="min-h-screen py-20 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          {/* Header */}
          <div className="mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">
              Settings
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg">
              Customize your experience
            </p>
          </div>

          {/* Theme Settings */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Palette className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle>Theme</CardTitle>
                  <CardDescription>
                    Choose a theme that suits your style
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

          {/* Additional Settings Can Be Added Here */}
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground text-center">
              More settings coming soon...
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
