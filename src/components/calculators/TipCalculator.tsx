import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { History, Trash2 } from "lucide-react";

interface HistoryItem {
  bill: string;
  tip: string;
  people: string;
  total: number;
  perPerson: number;
  timestamp: number;
}

export function TipCalculator() {
  const [billAmount, setBillAmount] = useState("");
  const [tipPercent, setTipPercent] = useState("");
  const [people, setPeople] = useState("1");
  const [result, setResult] = useState<{
    tipAmount: number;
    totalAmount: number;
    perPerson: number;
  } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("tip-calculator-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveToHistory = (bill: string, tip: string, ppl: string, total: number, perPerson: number) => {
    const newItem: HistoryItem = {
      bill,
      tip,
      people: ppl,
      total,
      perPerson,
      timestamp: Date.now()
    };
    const updated = [newItem, ...history].slice(0, 50);
    setHistory(updated);
    localStorage.setItem("tip-calculator-history", JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("tip-calculator-history");
  };

  const calculateTip = () => {
    const bill = parseFloat(billAmount);
    const tip = parseFloat(tipPercent);
    const numPeople = parseInt(people);
    
    if (bill > 0 && tip >= 0 && numPeople > 0) {
      const tipAmount = (bill * tip) / 100;
      const totalAmount = bill + tipAmount;
      const perPerson = totalAmount / numPeople;
      saveToHistory(billAmount, tipPercent, people, totalAmount, perPerson);
      setResult({ tipAmount, totalAmount, perPerson });
    }
  };

  const resetCalculator = () => {
    setBillAmount("");
    setTipPercent("");
    setPeople("1");
    setResult(null);
  };

  const quickTip = (percent: number) => {
    setTipPercent(percent.toString());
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
                  ${item.bill} + {item.tip}% ({item.people}p)
                </span>
                <span className="font-semibold">
                  ${item.perPerson.toFixed(2)}/person
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="bill" className="text-base font-semibold">Bill Amount ($)</Label>
          <Input
            id="bill"
            type="number"
            placeholder="Enter bill amount"
            value={billAmount}
            onChange={(e) => setBillAmount(e.target.value)}
            className="h-14 text-lg"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-base font-semibold">Quick Tip</Label>
          <div className="grid grid-cols-4 gap-3">
            {[10, 15, 18, 20].map((percent) => (
              <Button
                key={percent}
                onClick={() => quickTip(percent)}
                variant={tipPercent === percent.toString() ? "default" : "outline"}
                className="h-14 text-lg font-bold"
              >
                {percent}%
              </Button>
            ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="tip" className="text-base font-semibold">Custom Tip (%)</Label>
            <Input
              id="tip"
              type="number"
              placeholder="Enter tip %"
              value={tipPercent}
              onChange={(e) => setTipPercent(e.target.value)}
              className="h-14 text-lg"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="people" className="text-base font-semibold">Number of People</Label>
            <Input
              id="people"
              type="number"
              placeholder="1"
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              className="h-14 text-lg"
              min="1"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button
          onClick={calculateTip}
          className="h-14 text-lg font-bold bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white"
        >
          Calculate Tip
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
          <Card className="p-8 bg-gradient-to-br from-pink-500/20 to-rose-500/10 border-2 border-pink-500/30 shadow-xl">
            <div className="text-center space-y-2">
              <p className="text-lg text-muted-foreground">Total Amount</p>
              <p className="text-7xl font-bold text-pink-600 dark:text-pink-400">
                ${result.totalAmount.toFixed(2)}
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-muted/50 to-background border-2 border-muted shadow-lg">
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <p className="text-xs text-muted-foreground mb-1">Bill</p>
                  <p className="text-2xl font-bold text-foreground">
                    ${parseFloat(billAmount).toFixed(2)}
                  </p>
                </div>
                <div className="text-center p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <p className="text-xs text-muted-foreground mb-1">Tip ({tipPercent}%)</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    ${result.tipAmount.toFixed(2)}
                  </p>
                </div>
                <div className="text-center p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <p className="text-xs text-muted-foreground mb-1">People</p>
                  <p className="text-2xl font-bold text-foreground">
                    {people}
                  </p>
                </div>
              </div>
              
              <div className="text-center p-4 rounded-lg bg-gradient-to-r from-pink-500/20 to-rose-500/20 border-2 border-pink-500/30">
                <p className="text-sm text-muted-foreground mb-2">Amount Per Person</p>
                <p className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                  ${result.perPerson.toFixed(2)}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
