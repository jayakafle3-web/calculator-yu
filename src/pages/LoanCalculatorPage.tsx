import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoanCalculator } from "@/components/calculators/LoanCalculator";
import { AdBanner } from "@/components/AdBanner";
import { BottomAdBanner } from "@/components/BottomAdBanner";

const LoanCalculatorPage = () => {
  return (
    <>
      <Helmet>
        <title>Loan Calculator - Calculate EMI, Monthly Payments & Interest | CalcHub</title>
        <meta 
          name="description" 
          content="Calculate loan EMI, monthly payments, total interest, and repayment amount with our free loan calculator. Perfect for home loans, car loans, personal loans, and mortgages. Plan your finances with accurate EMI calculations and understand total loan costs before borrowing." 
        />
        <meta name="keywords" content="loan calculator, EMI calculator, mortgage calculator, home loan calculator, car loan calculator, personal loan calculator, interest calculator, monthly payment calculator, loan repayment calculator" />
        <link rel="canonical" href="https://yoursite.lovable.app/calculator/loan" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <header className="bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Loan Calculator</h1>
                <p className="text-muted-foreground mt-1">Calculate EMI, monthly payments, total interest & plan your home, car, or personal loan repayments</p>
              </div>
              <Button asChild variant="outline" size="sm" className="text-red-500 font-bold hover:text-red-600 border-red-500 hover:border-red-600">
                <Link to="/">
                  <Home className="mr-2 h-4 w-4" />
                  Back Home
                </Link>
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-8">
          <AdBanner />
          
          <article className="bg-card rounded-2xl shadow-lg p-8 border border-border mb-6">
            <LoanCalculator />
          </article>

          <BottomAdBanner />

          <section className="bg-card rounded-xl shadow-sm p-6 border border-border mt-8">
            <h2 className="text-2xl font-bold mb-4">Loan Calculator - Calculate EMI, Total Interest & Plan Loan Repayments</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Our comprehensive loan calculator helps you understand the complete financial picture before taking any loan. Calculate your Equated Monthly Installment (EMI), total payment amount over the loan term, and total interest cost by simply entering the loan amount, annual interest rate, and loan tenure in months or years. This powerful tool is essential for anyone considering home loans, car loans, personal loans, student loans, business loans, or any type of borrowing, providing transparent insights into long-term financial commitments before you sign loan agreements.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Understanding EMI Calculations</h3>
              <p>
                EMI (Equated Monthly Installment) is the fixed monthly payment amount you pay to lenders to repay your loan. It includes both principal amount repayment and interest charges, calculated using the reducing balance method where interest is charged only on the outstanding principal amount. Our calculator uses the standard EMI formula: EMI = [P x R x (1+R)^N]/[(1+R)^N-1], where P is principal loan amount, R is monthly interest rate, and N is loan tenure in months. Understanding this calculation helps you evaluate loan affordability, compare different loan offers, and make informed borrowing decisions that align with your financial capacity and long-term goals.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Why Total Interest Matters</h3>
              <p>
                The total interest amount often surprises borrowers who focus solely on monthly EMI payments without considering cumulative interest over the entire loan period. For example, a $200,000 home loan at 7% interest for 30 years results in approximately $279,000 in total interest paid - more than the original loan amount. Our calculator clearly displays this critical information, helping you understand the true cost of borrowing. This transparency enables you to compare loan terms, decide whether shorter tenures with higher EMIs but lower total interest make sense, negotiate better rates with lenders, or consider making prepayments to reduce interest burden significantly.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Financial Planning with Loan Calculators</h3>
              <p>
                Financial advisors, loan officers, and prudent borrowers rely on loan calculators for accurate projections and strategic planning. Whether buying your dream home, purchasing a vehicle, funding higher education, starting a business, or consolidating debt, knowing your exact EMI and total repayment amount helps you budget effectively and avoid overextending financially. Use this calculator to explore different loan scenarios: adjust loan amounts to see how borrowing less affects monthly payments, compare different interest rates to understand cost differences between lenders, experiment with various tenures to find the right balance between affordable monthly payments and total interest costs. Make sound financial decisions by understanding exactly what you'll pay monthly and cumulatively, ensuring loan commitments fit comfortably within your budget without compromising other financial goals or creating unnecessary stress.
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default LoanCalculatorPage;
