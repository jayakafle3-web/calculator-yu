import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { BasicCalculator } from "@/components/calculators/BasicCalculator";
import { BMICalculator } from "@/components/calculators/BMICalculator";
import { AgeCalculator } from "@/components/calculators/AgeCalculator";
import { DiscountCalculator } from "@/components/calculators/DiscountCalculator";
import { TipCalculator } from "@/components/calculators/TipCalculator";
import { LoanCalculator } from "@/components/calculators/LoanCalculator";
import { CurrencyConverter } from "@/components/calculators/CurrencyConverter";
import { LanguageTranslator } from "@/components/calculators/LanguageTranslator";
import { Card } from "@/components/ui/card";

const Index = () => {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: true 
    });
  };

  return (
    <>
      <Helmet>
        <title>Free Online Calculator - BMI, Age, Loan, Tip, Currency & Language Translator</title>
        <meta name="description" content="Free online calculators including BMI calculator, age calculator, loan EMI calculator, tip calculator, discount calculator, currency converter and language translator with real-time updates." />
        <meta name="keywords" content="calculator, BMI calculator, age calculator, loan calculator, tip calculator, discount calculator, currency converter, language translator, online calculator, free calculator" />
        <link rel="canonical" href="https://yourdomain.com/" />
      </Helmet>
      
      <CalculatorLayout>
        {(activeCalc) => (
          <>
            {activeCalc === "basic" && (
              <Card className="p-4 mb-6 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-primary/20">
                <div className="text-center space-y-2">
                  <p className="text-lg md:text-2xl font-bold text-foreground">
                    {formatDate(currentDateTime)}
                  </p>
                  <p className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {formatTime(currentDateTime)}
                  </p>
                </div>
              </Card>
            )}
            
            {activeCalc === "basic" && <BasicCalculator />}
            {activeCalc === "bmi" && <BMICalculator />}
            {activeCalc === "age" && <AgeCalculator />}
            {activeCalc === "discount" && <DiscountCalculator />}
            {activeCalc === "tip" && <TipCalculator />}
            {activeCalc === "loan" && <LoanCalculator />}
            {activeCalc === "currency" && <CurrencyConverter />}
            {activeCalc === "translator" && <LanguageTranslator />}
          </>
        )}
      </CalculatorLayout>
    </>
  );
};

export default Index;
