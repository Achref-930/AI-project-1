import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Palette } from "lucide-react";
import { useEffect, useState } from "react";

const themes = [
  { name: "Default", class: "" },
  { name: "Ocean", class: "theme-ocean" },
  { name: "Forest", class: "theme-forest" },
  { name: "Sunset", class: "theme-sunset" },
];

export function ThemePaletteSwitcher() {
  const [currentTheme, setCurrentTheme] = useState("");

  useEffect(() => {
    // Check if any theme class is already present
    const existingTheme = themes.find((t) => t.class && document.body.classList.contains(t.class));
    if (existingTheme) {
      setCurrentTheme(existingTheme.class);
    }
  }, []);

  const changeTheme = (themeClass: string) => {
    // Remove all theme classes
    themes.forEach((t) => {
      if (t.class) document.body.classList.remove(t.class);
    });

    // Add new theme class if not default
    if (themeClass) {
      document.body.classList.add(themeClass);
    }

    setCurrentTheme(themeClass);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="fixed top-6 right-6 z-50 h-14 w-14 rounded-full shadow-xl bg-background border-2 border-primary/20 hover:border-primary hover:scale-110 transition-all duration-300">
          <Palette className="h-7 w-7" />
          <span className="sr-only">Change Theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {themes.map((theme) => (
          <DropdownMenuItem key={theme.name} onClick={() => changeTheme(theme.class)}>
            {theme.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
