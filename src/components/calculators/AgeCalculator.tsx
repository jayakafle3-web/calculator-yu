import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { History, Trash2 } from "lucide-react";

interface HistoryItem {
  birthDate: string;
  years: number;
  months: number;
  days: number;
  timestamp: number;
}

export function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState<{
    years: number;
    months: number;
    days: number;
    totalDays: number;
    totalWeeks: number;
    totalMonths: number;
    totalHours: number;
    totalMinutes: number;
  } | null>(null);
  const [result, setResult] = useState<{
    years: number;
    months: number;
    days: number;
    totalWeeks: number;
    totalMonths: number;
    totalHours: number;
    totalMinutes: number;
    nextBirthday?: string;
    daysUntilBirthday?: number;
  } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("age-calculator-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveToHistory = (date: string, y: number, m: number, d: number) => {
    const newItem: HistoryItem = {
      birthDate: date,
      years: y,
      months: m,
      days: d,
      timestamp: Date.now()
    };
    const updated = [newItem, ...history].slice(0, 50);
    setHistory(updated);
    localStorage.setItem("age-calculator-history", JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("age-calculator-history");
  };

  const calculateAge = () => {
    const birth = new Date(birthDate);
    const today = new Date();
    
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();
    
    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    const totalDays = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    
    // Calculate next birthday
    let nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    
    // If birthday has passed this year, set it to next year
    if (nextBirthday < today) {
      nextBirthday = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    
    // Calculate days until next birthday
    const daysUntilBirthday = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    saveToHistory(birthDate, years, months, days);
    setResult({ 
      years, 
      months, 
      days, 
      totalWeeks, 
      totalMonths, 
      totalHours, 
      totalMinutes,
      nextBirthday: nextBirthday.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      daysUntilBirthday 
    });
  };

  const resetCalculator = () => {
    setBirthDate("");
    setResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Description Text */}
      <Card className="p-4 bg-primary/5 border-primary/20">
        <p className="text-sm md:text-base text-muted-foreground text-center">
          Calculate your exact age in years, months, and days. Get detailed life statistics including total weeks, months, hours, and minutes you've lived. Track your next birthday countdown!
        </p>
      </Card>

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
                <span className="text-muted-foreground">{item.birthDate}</span>
                <span className="font-semibold">
                  {item.years}y {item.months}m {item.days}d
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="space-y-2">
        <Label htmlFor="birthdate" className="text-base font-semibold">Birth Date</Label>
        <Input
          id="birthdate"
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          className="h-14 text-lg"
          max={new Date().toISOString().split('T')[0]}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button
          onClick={calculateAge}
          disabled={!birthDate}
          className="h-14 text-lg font-bold bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
        >
          Calculate Age
        </Button>
        <Button
          onClick={resetCalculator}
          variant="outline"
          className="h-14 text-lg font-bold border-2"
        >
          Reset
        </Button>
      </div>

      {/* Initial State - Show 00 */}
      {!result && (
        <div className="space-y-6">
          <Card className="p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20 shadow-xl">
            <div className="text-center space-y-4">
              <p className="text-xl text-muted-foreground">Your Age is</p>
              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <p className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    00
                  </p>
                  <p className="text-sm text-muted-foreground">Years</p>
                </div>
                <div className="space-y-2">
                  <p className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    00
                  </p>
                  <p className="text-sm text-muted-foreground">Months</p>
                </div>
                <div className="space-y-2">
                  <p className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    00
                  </p>
                  <p className="text-sm text-muted-foreground">Days</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-muted/50 to-background border-2 border-muted shadow-lg">
            <h3 className="text-xl font-bold text-center mb-6">Life Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <p className="text-sm text-muted-foreground mb-2">Total Weeks</p>
                <p className="text-2xl font-bold text-foreground">00</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <p className="text-sm text-muted-foreground mb-2">Total Months</p>
                <p className="text-2xl font-bold text-foreground">00</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <p className="text-sm text-muted-foreground mb-2">Total Hours</p>
                <p className="text-2xl font-bold text-foreground">00</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                <p className="text-sm text-muted-foreground mb-2">Total Minutes</p>
                <p className="text-2xl font-bold text-foreground">00</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          <Card className="p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20 shadow-xl">
            <div className="text-center space-y-4">
              <p className="text-xl text-muted-foreground">Your Age is</p>
              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <p className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {result.years}
                  </p>
                  <p className="text-sm text-muted-foreground">Years</p>
                </div>
                <div className="space-y-2">
                  <p className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {result.months}
                  </p>
                  <p className="text-sm text-muted-foreground">Months</p>
                </div>
                <div className="space-y-2">
                  <p className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {result.days}
                  </p>
                  <p className="text-sm text-muted-foreground">Days</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Next Birthday Card */}
          <Card className="p-8 bg-gradient-to-br from-pink-500/10 to-rose-500/10 border-2 border-pink-500/30 shadow-xl">
            <div className="text-center space-y-4">
              <p className="text-xl text-muted-foreground">🎂 Next Birthday</p>
              <p className="text-2xl font-bold text-foreground">
                {result.nextBirthday}
              </p>
              <div className="mt-4">
                <p className="text-lg text-muted-foreground mb-2">Days Until Birthday</p>
                <p className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                  {result.daysUntilBirthday}
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  {result.daysUntilBirthday === 0 ? "🎉 Happy Birthday!" : 
                   result.daysUntilBirthday === 1 ? "🎈 Tomorrow is your birthday!" : 
                   "days remaining"}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-muted/50 to-background border-2 border-muted shadow-lg">
            <h3 className="text-xl font-bold text-center mb-6">Life Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <p className="text-sm text-muted-foreground mb-2">Total Weeks</p>
                <p className="text-2xl font-bold text-foreground">
                  {result.totalWeeks?.toLocaleString() || "0"}
                </p>
              </div>
              <div className="text-center p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <p className="text-sm text-muted-foreground mb-2">Total Months</p>
                <p className="text-2xl font-bold text-foreground">
                  {result.totalMonths || "0"}
                </p>
              </div>
              <div className="text-center p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <p className="text-sm text-muted-foreground mb-2">Total Hours</p>
                <p className="text-2xl font-bold text-foreground">
                  {result.totalHours?.toLocaleString() || "0"}
                </p>
              </div>
              <div className="text-center p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                <p className="text-sm text-muted-foreground mb-2">Total Minutes</p>
                <p className="text-2xl font-bold text-foreground">
                  {result.totalMinutes?.toLocaleString() || "0"}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
