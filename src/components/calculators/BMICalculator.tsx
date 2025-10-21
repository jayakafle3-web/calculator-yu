import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { History, Trash2 } from "lucide-react";

interface HistoryItem {
  weight: string;
  height: string;
  bmi: number;
  category: string;
  timestamp: number;
}

export function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  useEffect(() => {
    const saved = localStorage.getItem("bmi-calculator-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveToHistory = (w: string, h: string, bmiValue: number, cat: string) => {
    const newItem: HistoryItem = {
      weight: w,
      height: h,
      bmi: bmiValue,
      category: cat,
      timestamp: Date.now()
    };
    const updated = [newItem, ...history].slice(0, 50);
    setHistory(updated);
    localStorage.setItem("bmi-calculator-history", JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("bmi-calculator-history");
  };

  const calculateBMI = () => {
    const w = parseFloat(weight);
    let h = parseFloat(height);
    
    if (w > 0 && h > 0) {
      let result: number;
      if (unit === "metric") {
        h = h / 100; // convert cm to m
        result = w / (h * h);
      } else {
        // imperial: BMI = (weight in lbs / (height in inches)²) × 703
        result = (w / (h * h)) * 703;
      }
      const bmiValue = parseFloat(result.toFixed(1));
      const category = getBMICategory(bmiValue).category;
      saveToHistory(weight, height, bmiValue, category);
      setBmi(bmiValue);
    }
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: "Underweight", color: "bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/30" };
    if (bmi < 25) return { category: "Normal weight", color: "bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/30" };
    if (bmi < 30) return { category: "Overweight", color: "bg-orange-500/20 text-orange-600 dark:text-orange-400 border-orange-500/30" };
    return { category: "Obese", color: "bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30" };
  };

  const resetCalculator = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
  };

  return (
    <div className="space-y-6">
      {/* Description Text */}
      <Card className="p-4 bg-primary/5 border-primary/20">
        <p className="text-sm md:text-base text-muted-foreground text-center">
          Calculate your Body Mass Index (BMI) using metric or imperial units. Track your BMI history and understand your health category with instant results.
        </p>
      </Card>

      {/* Unit Selection - Top */}
      <div className="flex justify-center gap-2">
        <Button
          onClick={() => setUnit("metric")}
          className={`px-6 md:px-8 h-10 md:h-12 rounded-full font-semibold text-sm md:text-base ${
            unit === "metric"
              ? "bg-orange-500 hover:bg-orange-600 text-white"
              : "bg-slate-100 hover:bg-slate-200 text-slate-700"
          }`}
        >
          Metric
        </Button>
        <Button
          onClick={() => setUnit("imperial")}
          className={`px-6 md:px-8 h-10 md:h-12 rounded-full font-semibold text-sm md:text-base ${
            unit === "imperial"
              ? "bg-orange-500 hover:bg-orange-600 text-white"
              : "bg-slate-100 hover:bg-slate-200 text-slate-700"
          }`}
        >
          Imperial
        </Button>
      </div>

      {/* Input Selection - Compact */}
      <Card className="p-4 md:p-6 bg-background border shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <div className="space-y-2">
            <Label htmlFor="weight" className="text-xs md:text-sm font-medium text-slate-600 flex items-center gap-2">
              <span>⚖️</span> Weight ({unit === "metric" ? "kg" : "lbs"})
            </Label>
            <Select value={weight} onValueChange={setWeight}>
              <SelectTrigger className="h-10 md:h-12 text-sm md:text-base">
                <SelectValue placeholder={`Select ${unit === "metric" ? "kg" : "lbs"}`} />
              </SelectTrigger>
              <SelectContent className="max-h-[200px]">
                {unit === "metric" 
                  ? Array.from({ length: 221 }, (_, i) => i + 30).map(w => (
                      <SelectItem key={w} value={w.toString()}>{w} kg</SelectItem>
                    ))
                  : Array.from({ length: 401 }, (_, i) => i + 60).map(w => (
                      <SelectItem key={w} value={w.toString()}>{w} lbs</SelectItem>
                    ))
                }
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="height" className="text-xs md:text-sm font-medium text-slate-600 flex items-center gap-2">
              <span>📏</span> Height ({unit === "metric" ? "cm" : "in"})
            </Label>
            <Select value={height} onValueChange={setHeight}>
              <SelectTrigger className="h-10 md:h-12 text-sm md:text-base">
                <SelectValue placeholder={`Select ${unit === "metric" ? "cm" : "in"}`} />
              </SelectTrigger>
              <SelectContent className="max-h-[200px]">
                {unit === "metric"
                  ? Array.from({ length: 171 }, (_, i) => i + 100).map(h => (
                      <SelectItem key={h} value={h.toString()}>{h} cm</SelectItem>
                    ))
                  : Array.from({ length: 81 }, (_, i) => i + 40).map(h => (
                      <SelectItem key={h} value={h.toString()}>{h} in</SelectItem>
                    ))
                }
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          onClick={calculateBMI}
          disabled={!weight || !height}
          className="w-full h-12 md:h-14 text-base md:text-lg font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-lg mt-4"
        >
          Calculate BMI
        </Button>
      </Card>

      {/* History Section */}
      <div className="flex justify-between items-center">
        <Button
          onClick={() => setShowHistory(!showHistory)}
          variant="outline"
          size="sm"
          className="flex items-center gap-2 text-xs md:text-sm"
        >
          <History className="h-3 w-3 md:h-4 md:w-4" />
          History ({history.length})
        </Button>
        {history.length > 0 && (
          <Button
            onClick={clearHistory}
            variant="ghost"
            size="sm"
            className="flex items-center gap-2 text-xs md:text-sm"
          >
            <Trash2 className="h-3 w-3 md:h-4 md:w-4" />
            Clear
          </Button>
        )}
      </div>

      {showHistory && history.length > 0 && (
        <Card className="p-4 max-h-48 overflow-y-auto">
          <div className="space-y-2">
            {history.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-2 rounded hover:bg-muted/50 text-xs md:text-sm"
              >
                <span className="text-muted-foreground">
                  {item.weight}kg, {item.height}cm
                </span>
                <span className="font-semibold">
                  BMI: {item.bmi} ({item.category})
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-6 bg-background border shadow-sm">
        <h4 className="font-semibold mb-4 text-lg text-center">BMI Categories</h4>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50 border border-slate-200">
            <span className="font-medium">Below 18.5</span>
            <span className="px-4 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
              Underweight
            </span>
          </div>
          <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50 border border-slate-200">
            <span className="font-medium">18.5 - 24.9</span>
            <span className="px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
              Normal weight
            </span>
          </div>
          <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50 border border-slate-200">
            <span className="font-medium">25.0 - 29.9</span>
            <span className="px-4 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm font-semibold">
              Overweight
            </span>
          </div>
          <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50 border border-slate-200">
            <span className="font-medium">30.0 and above</span>
            <span className="px-4 py-1 rounded-full bg-red-100 text-red-700 text-sm font-semibold">
              Obese
            </span>
          </div>
        </div>

        {bmi !== null && (
          <div className="mt-6 p-6 rounded-lg bg-orange-50 border-2 border-orange-200">
            <p className="text-sm text-slate-600 mb-2 text-center">Your BMI Result</p>
            <p className="text-5xl font-bold text-slate-900 text-center mb-3">{bmi}</p>
            <p className="text-center">
              <span className={`inline-block px-6 py-2 rounded-full font-semibold ${
                bmi < 18.5 ? "bg-blue-100 text-blue-700" :
                bmi < 25 ? "bg-green-100 text-green-700" :
                bmi < 30 ? "bg-yellow-100 text-yellow-700" :
                "bg-red-100 text-red-700"
              }`}>
                {getBMICategory(bmi).category}
              </span>
            </p>
          </div>
        )}

      </Card>
    </div>
  );
}
