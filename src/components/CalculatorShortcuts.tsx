import { useNavigate } from "react-router-dom";
import { Heart, Calendar, Tag, DollarSign, PiggyBank, Banknote, Languages } from "lucide-react";

const shortcuts = [
  { id: "bmi", title: "BMI Calculator", icon: Heart, path: "/calculator/bmi", color: "from-red-500 to-pink-500" },
  { id: "age", title: "Age Calculator", icon: Calendar, path: "/calculator/age", color: "from-blue-500 to-cyan-500" },
  { id: "discount", title: "Discount Calculator", icon: Tag, path: "/calculator/discount", color: "from-green-500 to-emerald-500" },
  { id: "tip", title: "Tip Calculator", icon: DollarSign, path: "/calculator/tip", color: "from-yellow-500 to-orange-500" },
  { id: "loan", title: "Loan Calculator", icon: PiggyBank, path: "/calculator/loan", color: "from-purple-500 to-violet-500" },
  { id: "currency", title: "Currency Converter", icon: Banknote, path: "/calculator/currency", color: "from-indigo-500 to-blue-500" },
  { id: "translator", title: "Language Translator", icon: Languages, path: "/translator/language", color: "from-teal-500 to-cyan-500" },
];

export function CalculatorShortcuts() {
  const navigate = useNavigate();

  return (
    <div className="mb-6">
      <h3 className="text-xl font-bold mb-4 text-foreground">Quick Access</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {shortcuts.map((shortcut) => (
          <div
            key={shortcut.id}
            onClick={() => navigate(shortcut.path)}
            className="cursor-pointer transition-all duration-300 hover:scale-110 group"
          >
            <div className="flex flex-col items-center gap-2 text-center">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${shortcut.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                <shortcut.icon className="w-8 h-8 text-white" />
              </div>
              <span className="text-sm font-semibold text-foreground">{shortcut.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
