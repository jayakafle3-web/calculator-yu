import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DiscountCalculator } from "@/components/calculators/DiscountCalculator";
import { AdBanner } from "@/components/AdBanner";
import { BottomAdBanner } from "@/components/BottomAdBanner";

const DiscountCalculatorPage = () => {
  return (
    <>
      <Helmet>
        <title>Discount Calculator - Calculate Sale Price & Savings | CalcHub</title>
        <meta 
          name="description" 
          content="Calculate discounts instantly with our free discount calculator. Find final price, savings amount, and percentage off for any product. Perfect for shopping, sales, Black Friday deals, and determining how much you save. Quick, accurate, and easy to use online tool." 
        />
        <meta name="keywords" content="discount calculator, sale calculator, percentage off calculator, savings calculator, price calculator, final price calculator, shopping calculator, sale price calculator" />
        <link rel="canonical" href="https://yoursite.lovable.app/calculator/discount" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <header className="bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Discount Calculator</h1>
                <p className="text-muted-foreground mt-1">Find the best deals! Calculate final prices, percentage discounts, and savings instantly for shopping</p>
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
            <DiscountCalculator />
          </article>

          <BottomAdBanner />

          <section className="bg-card rounded-xl shadow-sm p-6 border border-border mt-8">
            <h2 className="text-2xl font-bold mb-4">Discount Calculator - Calculate Sale Prices, Savings & Best Shopping Deals</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Our discount calculator is an essential tool for smart shoppers and savvy consumers looking to maximize savings. Instantly calculate final prices after discount, exact savings amount, and percentage off for any product. Whether you're shopping during Black Friday sales, Cyber Monday deals, seasonal clearances, or everyday promotions, this calculator helps you determine the true value of discounts and make informed purchasing decisions. Simply enter the original price and discount percentage to see your savings in seconds, eliminating guesswork and confusion at checkout.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">How to Use the Discount Calculator</h3>
              <p>
                Using our discount calculator is quick and straightforward. Enter the original price of the product in dollars, then input the discount percentage (for example, 25% off, 50% off). You can also use our quick preset buttons for common discount percentages like 10%, 15%, 20%, 25%, 30%, or 50% for even faster calculations. Click Calculate to instantly see the final price you'll pay, the savings amount in dollars, and confirm the discount percentage. The calculator also supports fixed amount discounts - just switch the discount type and enter the dollar amount off. Perfect for comparing multiple deals quickly and finding the best value.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Smart Shopping with Discount Calculations</h3>
              <p>
                Understanding actual savings is crucial for budget-conscious shopping. Retailers often advertise percentage discounts like "40% off" or "Buy 2 Get 1 Free", but calculating the actual dollar savings and final price isn't always easy mentally, especially when comparing multiple deals simultaneously. Our calculator eliminates this hassle by providing instant, accurate calculations that help you evaluate whether a deal truly fits your budget and expectations. Compare deals across different stores, determine if bulk purchases with discounts offer better value, and avoid impulse buying by seeing exact savings before committing to purchase.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Perfect for Shoppers, Retailers & Business</h3>
              <p>
                This discount calculator serves multiple purposes beyond consumer shopping. Small business owners and retailers use it to calculate sale prices and determine optimal markdown percentages for inventory clearance. Marketing professionals plan promotional pricing strategies and evaluate discount structures. Students use it to understand percentage calculations in real-world scenarios. Accountants and bookkeepers verify discount calculations in invoices and receipts. The calculator maintains calculation history, allowing you to track and compare multiple discount scenarios. Whether you're a deal hunter looking for maximum savings, a business owner planning sales events, or anyone who wants to understand the true cost of purchases after discounts, this tool provides transparent, accurate calculations that empower better financial decisions every single time you shop.
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default DiscountCalculatorPage;
