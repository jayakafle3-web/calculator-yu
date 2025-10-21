import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { History, Trash2 } from "lucide-react";

interface HistoryItem {
  expression: string;
  result: string;
  timestamp: number;
}

export function BasicCalculator() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [newNumber, setNewNumber] = useState(true);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("basic-calculator-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveToHistory = (expression: string, result: string) => {
    const newItem: HistoryItem = {
      expression,
      result,
      timestamp: Date.now()
    };
    const updated = [newItem, ...history].slice(0, 50); // Keep last 50
    setHistory(updated);
    localStorage.setItem("basic-calculator-history", JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("basic-calculator-history");
  };

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      if (operation) {
        setExpression(`${previousValue} ${operation} ${num}`);
      } else {
        setExpression(num);
      }
      setNewNumber(false);
    } else {
      const newDisplay = display === "0" ? num : display + num;
      setDisplay(newDisplay);
      if (operation && previousValue !== null) {
        setExpression(`${previousValue} ${operation} ${newDisplay}`);
      } else {
        setExpression(newDisplay);
      }
    }
  };

  const handleOperation = (op: string) => {
    const current = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(current);
      setExpression(`${current} ${op}`);
    } else if (operation) {
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(result);
      setExpression(`${result} ${op}`);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev: number, current: number, op: string): number => {
    switch (op) {
      case "+": return prev + current;
      case "-": return prev - current;
      case "×": return prev * current;
      case "÷": return prev / current;
      default: return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const current = parseFloat(display);
      const result = calculate(previousValue, current, operation);
      const fullExpression = `${previousValue} ${operation} ${current}`;
      saveToHistory(fullExpression, String(result));
      setDisplay(String(result));
      setExpression(`${fullExpression} = ${result}`);
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setExpression("");
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleDecimal = () => {
    if (!display.includes(".")) {
      setDisplay(display + ".");
      setNewNumber(false);
    }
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
                <span className="text-muted-foreground">{item.expression}</span>
                <span className="font-semibold">= {item.result}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-8 bg-background border shadow-sm">
        {expression && (
          <div className="text-right text-lg text-muted-foreground mb-2 min-h-[28px]">
            {expression}
          </div>
        )}
        <div className="text-right text-6xl font-bold text-foreground mb-2 truncate min-h-[80px] flex items-center justify-end">
          {display}
        </div>
      </Card>

      <div className="grid grid-cols-4 gap-3">
        {/* Top Row - AC, C, Delete, Divide */}
        <Button
          onClick={handleClear}
          className="h-16 text-xl font-semibold bg-slate-600 hover:bg-slate-700 text-white rounded-xl"
        >
          AC
        </Button>
        <Button
          onClick={() => setDisplay("0")}
          className="h-16 text-xl font-semibold bg-slate-600 hover:bg-slate-700 text-white rounded-xl"
        >
          C
        </Button>
        <Button
          onClick={() => setDisplay(display.slice(0, -1) || "0")}
          className="h-16 text-xl font-semibold bg-slate-600 hover:bg-slate-700 text-white rounded-xl"
        >
          ⌫
        </Button>
        <Button
          onClick={() => handleOperation("÷")}
          className="h-16 text-xl font-semibold bg-orange-500 hover:bg-orange-600 text-white rounded-xl"
        >
          ÷
        </Button>

        {/* Number Rows */}
        <Button
          onClick={() => handleNumber("7")}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          7
        </Button>
        <Button
          onClick={() => handleNumber("8")}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          8
        </Button>
        <Button
          onClick={() => handleNumber("9")}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          9
        </Button>
        <Button
          onClick={() => handleOperation("×")}
          className="h-16 text-xl font-semibold bg-orange-500 hover:bg-orange-600 text-white rounded-xl"
        >
          ×
        </Button>

        <Button
          onClick={() => handleNumber("4")}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          4
        </Button>
        <Button
          onClick={() => handleNumber("5")}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          5
        </Button>
        <Button
          onClick={() => handleNumber("6")}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          6
        </Button>
        <Button
          onClick={() => handleOperation("-")}
          className="h-16 text-xl font-semibold bg-orange-500 hover:bg-orange-600 text-white rounded-xl"
        >
          -
        </Button>

        <Button
          onClick={() => handleNumber("1")}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          1
        </Button>
        <Button
          onClick={() => handleNumber("2")}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          2
        </Button>
        <Button
          onClick={() => handleNumber("3")}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          3
        </Button>
        <Button
          onClick={() => handleOperation("+")}
          className="h-16 text-xl font-semibold bg-orange-500 hover:bg-orange-600 text-white rounded-xl"
        >
          +
        </Button>

        <Button
          onClick={() => handleNumber("0")}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          0
        </Button>
        <Button
          onClick={handleDecimal}
          className="h-16 text-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-xl"
        >
          .
        </Button>
        <Button
          onClick={handleEquals}
          className="h-16 text-xl font-semibold bg-orange-500 hover:bg-orange-600 text-white rounded-xl col-span-2"
        >
          =
        </Button>
      </div>
    </div>
  );
}
