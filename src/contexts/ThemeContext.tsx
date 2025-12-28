import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type Theme =
  | "light"
  | "dark"
  | "ocean"
  | "sunset"
  | "forest"
  | "purple"
  | "rose"
  | "cyberpunk";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themes: { value: Theme; label: string; description: string }[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const themeConfigurations = [
  {
    value: "light" as Theme,
    label: "Light",
    description: "Clean and bright",
  },
  {
    value: "dark" as Theme,
    label: "Dark",
    description: "Easy on the eyes",
  },
  {
    value: "ocean" as Theme,
    label: "Ocean",
    description: "Cool blue tones",
  },
  {
    value: "sunset" as Theme,
    label: "Sunset",
    description: "Warm orange and pink",
  },
  {
    value: "forest" as Theme,
    label: "Forest",
    description: "Natural green vibes",
  },
  {
    value: "purple" as Theme,
    label: "Purple Dream",
    description: "Royal purple theme",
  },
  {
    value: "rose" as Theme,
    label: "Rose Gold",
    description: "Elegant and soft",
  },
  {
    value: "cyberpunk" as Theme,
    label: "Cyberpunk",
    description: "Neon and futuristic",
  },
];

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("app-theme") as Theme;
    return savedTheme || "light";
  });

  useEffect(() => {
    const root = window.document.documentElement;

    // Remove all theme classes
    root.classList.remove(
      "light",
      "dark",
      "theme-ocean",
      "theme-sunset",
      "theme-forest",
      "theme-purple",
      "theme-rose",
      "theme-cyberpunk"
    );

    // Add the current theme class
    if (theme === "light" || theme === "dark") {
      root.classList.add(theme);
    } else {
      root.classList.add(`theme-${theme}`);
    }

    // Save to localStorage
    localStorage.setItem("app-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, themes: themeConfigurations }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
