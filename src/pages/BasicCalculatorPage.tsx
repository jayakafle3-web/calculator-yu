import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BasicCalculator } from "@/components/calculators/BasicCalculator";
import { AdBanner } from "@/components/AdBanner";
import { BottomAdBanner } from "@/components/BottomAdBanner";

const BasicCalculatorPage = () => {
  return (
    <>
      <Helmet>
        <title>Basic Calculator - Free Online Calculator | CalcHub</title>
        <meta 
          name="description" 
          content="Free online basic calculator for quick mathematical calculations. Perform addition, subtraction, multiplication, and division with ease. Perfect for students, professionals, and anyone needing instant calculations. Simple, fast, and accurate calculator available 24/7." 
        />
        <meta name="keywords" content="basic calculator, online calculator, free calculator, math calculator, simple calculator, addition calculator, subtraction calculator, multiplication calculator, division calculator" />
        <link rel="canonical" href="https://yoursite.lovable.app/calculator/basic" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <header className="bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Basic Calculator</h1>
                <p className="text-muted-foreground mt-1">Fast, accurate, and easy-to-use online calculator for all your basic math operations</p>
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
            <BasicCalculator />
          </article>

          <BottomAdBanner />

          <section className="bg-card rounded-xl shadow-sm p-6 border border-border mt-8">
            <h2 className="text-2xl font-bold mb-4">Free Online Basic Calculator - Fast & Accurate Mathematical Calculations</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Our free online basic calculator provides instant mathematical calculations for addition, subtraction, multiplication, and division operations. Whether you're a student solving homework problems, a professional handling quick business calculations, or anyone needing reliable math results, this calculator delivers accurate answers in seconds. The intuitive interface requires no learning curve - simply click numbers and operators to perform calculations instantly on any device.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Key Features of Our Calculator</h3>
              <p>
                This calculator supports all basic arithmetic operations including addition (+), subtraction (-), multiplication (×), and division (÷) with full decimal point precision. The responsive design works flawlessly on desktop computers, tablets, and smartphones, ensuring you can calculate anywhere, anytime. Features include a clear button to reset calculations, delete function to fix mistakes, and a history tracker to review previous calculations. No installation, registration, or downloads required - access instantly through your web browser.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Perfect for Daily Use</h3>
              <p>
                Ideal for calculating bills at restaurants, splitting costs among friends, converting measurements in recipes, balancing budgets, doing quick math homework, or any situation requiring instant mathematical results. Our calculator maintains accuracy up to multiple decimal places, ensuring precision for financial calculations, scientific computations, and everyday math needs. The display shows both your current calculation and the complete expression, making it easy to verify your work and catch errors before getting results.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Why Choose Our Basic Calculator?</h3>
              <p>
                Unlike physical calculators that can run out of battery or get lost, our online calculator is always available 24/7 from any internet-connected device. The clean, modern interface eliminates confusion with clearly labeled buttons and large, readable displays. Perfect for students during exams, professionals in meetings, shoppers comparing prices, or anyone needing reliable mathematical calculations without the hassle of downloading apps or carrying physical calculators. Fast loading times and smooth performance ensure you get results instantly without delays or interruptions.
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default BasicCalculatorPage;
