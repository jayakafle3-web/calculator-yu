import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { History, Trash2 } from "lucide-react";

interface HistoryItem {
  originalPrice: string;
  discount: string;
  finalPrice: number;
  savings: number;
  timestamp: number;
}

export function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [result, setResult] = useState<{
    finalPrice: number;
    savings: number;
  } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">("percentage");

  useEffect(() => {
    const saved = localStorage.getItem("discount-calculator-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveToHistory = (price: string, discount: string, final: number, save: number) => {
    const newItem: HistoryItem = {
      originalPrice: price,
      discount: discount,
      finalPrice: final,
      savings: save,
      timestamp: Date.now()
    };
    const updated = [newItem, ...history].slice(0, 50);
    setHistory(updated);
    localStorage.setItem("discount-calculator-history", JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("discount-calculator-history");
  };

  const calculateDiscount = () => {
    const price = parseFloat(originalPrice);
    const discount = parseFloat(discountPercent);
    
    if (price > 0 && discount >= 0) {
      let savings: number;
      let finalPrice: number;

      if (discountType === "percentage") {
        if (discount > 100) return;
        savings = (price * discount) / 100;
        finalPrice = price - savings;
      } else {
        // fixed amount
        if (discount > price) return;
        savings = discount;
        finalPrice = price - savings;
      }
      
      saveToHistory(originalPrice, discountPercent, finalPrice, savings);
      setResult({ finalPrice, savings });
    }
  };

  const resetCalculator = () => {
    setOriginalPrice("");
    setDiscountPercent("");
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <Button
          onClick={() => setShowHistory(!showHistory)}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <History className="h-4 w-4" />
          History ({history.length})
        </Button>
        {history.length > 0 && (
          <Button
            onClick={clearHistory}
            variant="ghost"
            size="sm"
            className="flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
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
                className="flex justify-between items-center p-2 rounded hover:bg-muted/50 text-sm"
              >
                <span className="text-muted-foreground">
                  ${item.originalPrice} - {item.discount}%
                </span>
                <span className="font-semibold">
                  ${item.finalPrice.toFixed(2)} (Save: ${item.savings.toFixed(2)})
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-6 bg-background border shadow-sm">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="price" className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <span>$</span> Original Price
            </Label>
            <Input
              id="price"
              type="number"
              placeholder="0.00"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              className="h-12 text-base border-slate-200"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium text-slate-600">Discount Type</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={() => setDiscountType("percentage")}
                className={`h-12 rounded-lg font-semibold ${
                  discountType === "percentage"
                    ? "bg-orange-500 hover:bg-orange-600 text-white"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                % Percentage
              </Button>
              <Button
                onClick={() => setDiscountType("fixed")}
                className={`h-12 rounded-lg font-semibold ${
                  discountType === "fixed"
                    ? "bg-orange-500 hover:bg-orange-600 text-white"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                $ Fixed Amount
              </Button>
            </div>
          </div>

          {discountType === "percentage" && (
            <>
              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-600">Quick Presets</Label>
                <div className="grid grid-cols-6 gap-2">
                  {[10, 15, 20, 25, 30, 50].map((preset) => (
                    <Button
                      key={preset}
                      onClick={() => setDiscountPercent(preset.toString())}
                      className="h-10 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg"
                    >
                      {preset}%
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="discount" className="text-sm font-medium text-slate-600 flex items-center gap-2">
                  <span>%</span> Discount Percentage
                </Label>
                <div className="relative">
                  <Input
                    id="discount"
                    type="number"
                    placeholder="0"
                    value={discountPercent}
                    onChange={(e) => setDiscountPercent(e.target.value)}
                    className="h-12 text-base border-slate-200 pr-8"
                    max="100"
                    min="0"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">%</span>
                </div>
              </div>
            </>
          )}

          {discountType === "fixed" && (
            <div className="space-y-2">
              <Label htmlFor="discount" className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <span>$</span> Discount Amount
              </Label>
              <Input
                id="discount"
                type="number"
                placeholder="0.00"
                value={discountPercent}
                onChange={(e) => setDiscountPercent(e.target.value)}
                className="h-12 text-base border-slate-200"
                min="0"
              />
            </div>
          )}

          <Button
            onClick={calculateDiscount}
            className="w-full h-14 text-lg font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-lg"
          >
            Calculate Discount
          </Button>
        </div>
      </Card>

      {result !== null && (
        <div className="space-y-4">
          <Card className="p-8 bg-gradient-to-br from-green-500/20 to-emerald-500/10 border-2 border-green-500/30 shadow-xl">
            <div className="text-center space-y-2">
              <p className="text-lg text-muted-foreground">Final Price</p>
              <p className="text-7xl font-bold text-green-600 dark:text-green-400">
                ${result.finalPrice.toFixed(2)}
              </p>
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-to-br from-muted/50 to-background border-2 border-muted shadow-lg">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                <p className="text-sm text-muted-foreground mb-2">Original Price</p>
                <p className="text-3xl font-bold text-foreground line-through">
                  ${parseFloat(originalPrice).toFixed(2)}
                </p>
              </div>
              <div className="text-center p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <p className="text-sm text-muted-foreground mb-2">You Save</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                  ${result.savings.toFixed(2)}
                </p>
              </div>
            </div>
            <div className="mt-4 text-center p-3 rounded-lg bg-purple-500/10">
              <p className="text-lg font-semibold">
                Discount Applied: <span className="text-purple-600 dark:text-purple-400">{discountPercent}%</span>
              </p>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
