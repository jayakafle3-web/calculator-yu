import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { History, Trash2 } from "lucide-react";

interface HistoryItem {
  principal: string;
  rate: string;
  years: string;
  monthlyPayment: number;
  totalPayment: number;
  timestamp: number;
}

export function LoanCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState<{
    monthlyPayment: number;
    totalPayment: number;
    totalInterest: number;
  } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("loan-calculator-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveToHistory = (p: string, r: string, y: string, monthly: number, total: number) => {
    const newItem: HistoryItem = {
      principal: p,
      rate: r,
      years: y,
      monthlyPayment: monthly,
      totalPayment: total,
      timestamp: Date.now()
    };
    const updated = [newItem, ...history].slice(0, 50);
    setHistory(updated);
    localStorage.setItem("loan-calculator-history", JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("loan-calculator-history");
  };

  const calculateLoan = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100 / 12; // monthly interest rate
    const n = parseFloat(years) * 12; // number of payments
    
    if (p > 0 && r >= 0 && n > 0) {
      const monthlyPayment = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPayment = monthlyPayment * n;
      const totalInterest = totalPayment - p;
      
      saveToHistory(principal, rate, years, monthlyPayment, totalPayment);
      setResult({ monthlyPayment, totalPayment, totalInterest });
    }
  };

  const resetCalculator = () => {
    setPrincipal("");
    setRate("");
    setYears("");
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
                  ${item.principal} @ {item.rate}% ({item.years}y)
                </span>
                <span className="font-semibold">
                  EMI: ${item.monthlyPayment.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="principal" className="text-base font-semibold">Loan Amount ($)</Label>
          <Input
            id="principal"
            type="number"
            placeholder="Enter loan amount"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className="h-14 text-lg"
          />
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="rate" className="text-base font-semibold">Annual Interest Rate (%)</Label>
            <Input
              id="rate"
              type="number"
              placeholder="Enter rate"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="h-14 text-lg"
              step="0.1"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="years" className="text-base font-semibold">Loan Term (Years)</Label>
            <Input
              id="years"
              type="number"
              placeholder="Enter years"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              className="h-14 text-lg"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button
          onClick={calculateLoan}
          className="h-14 text-lg font-bold bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white"
        >
          Calculate EMI
        </Button>
        <Button
          onClick={resetCalculator}
          variant="outline"
          className="h-14 text-lg font-bold border-2"
        >
          Reset
        </Button>
      </div>

      {result !== null && (
        <div className="space-y-4">
          <Card className="p-8 bg-gradient-to-br from-indigo-500/20 to-blue-500/10 border-2 border-indigo-500/30 shadow-xl">
            <div className="text-center space-y-2">
              <p className="text-lg text-muted-foreground">Monthly Payment (EMI)</p>
              <p className="text-7xl font-bold text-indigo-600 dark:text-indigo-400">
                ${result.monthlyPayment.toFixed(2)}
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-muted/50 to-background border-2 border-muted shadow-lg">
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <p className="text-xs text-muted-foreground mb-1">Principal</p>
                  <p className="text-2xl font-bold text-foreground">
                    ${parseFloat(principal).toLocaleString()}
                  </p>
                </div>
                <div className="text-center p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <p className="text-xs text-muted-foreground mb-1">Rate</p>
                  <p className="text-2xl font-bold text-foreground">
                    {rate}%
                  </p>
                </div>
                <div className="text-center p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <p className="text-xs text-muted-foreground mb-1">Term</p>
                  <p className="text-2xl font-bold text-foreground">
                    {years}y
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                  <p className="text-sm text-muted-foreground mb-2">Total Payment</p>
                  <p className="text-3xl font-bold text-foreground">
                    ${result.totalPayment.toLocaleString(undefined, {maximumFractionDigits: 2, minimumFractionDigits: 2})}
                  </p>
                </div>
                <div className="text-center p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                  <p className="text-sm text-muted-foreground mb-2">Total Interest</p>
                  <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                    ${result.totalInterest.toLocaleString(undefined, {maximumFractionDigits: 2, minimumFractionDigits: 2})}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
