import { useLocation } from "react-router-dom";
import { AdBanner } from "@/components/AdBanner";
import { BottomAdBanner } from "@/components/BottomAdBanner";
import { CalculatorShortcuts } from "@/components/CalculatorShortcuts";


interface CalculatorLayoutProps {
  children: (activeCalc: string) => React.ReactNode;
}

export function CalculatorLayout({ children }: CalculatorLayoutProps) {
  const location = useLocation();
  
  const getActiveCalc = () => {
    if (location.pathname === "/" || location.pathname === "/calculator/basic") return "basic";
    if (location.pathname.includes("/bmi")) return "bmi";
    if (location.pathname.includes("/age")) return "age";
    if (location.pathname.includes("/discount")) return "discount";
    if (location.pathname.includes("/tip")) return "tip";
    if (location.pathname.includes("/loan")) return "loan";
    if (location.pathname.includes("/currency")) return "currency";
    if (location.pathname.includes("/translator")) return "translator";
    return "basic";
  };

  const activeCalc = getActiveCalc();

  const getTitle = () => {
    switch(activeCalc) {
      case "basic": return "Smart Calculator Hub";
      case "bmi": return "BMI Calculator";
      case "age": return "Age Calculator";
      case "discount": return "Discount Calculator";
      case "tip": return "Tip Calculator";
      case "loan": return "Loan Calculator";
      case "currency": return "Currency Converter";
      case "translator": return "Language Translator";
      default: return "Calculator";
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-background to-muted">
      <main className="p-4 md:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {getTitle()}
          </h1>
          
          {activeCalc === "basic" && <CalculatorShortcuts />}
          
          <AdBanner />
          
          <div className="bg-card rounded-2xl shadow-lg p-4 md:p-8 border border-border mt-6">
            {children(activeCalc)}
          </div>

          <BottomAdBanner />
        </div>
      </main>
    </div>
  );
}
