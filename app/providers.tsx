import { ThemeProvider } from "next-themes";
import { PortfolioThemeProvider, PortfolioTheme } from "../context/portfolio-theme-provider";
import { TooltipProvider } from "../common/tooltip";

export function Providers({
  children,
  theme,
}: {
  children: React.ReactNode;
  theme: PortfolioTheme;
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <PortfolioThemeProvider theme={theme}>
        <TooltipProvider>{children}</TooltipProvider>
      </PortfolioThemeProvider>
    </ThemeProvider>
  );
}
