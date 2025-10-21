import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AgeCalculator } from "@/components/calculators/AgeCalculator";
import { AdBanner } from "@/components/AdBanner";
import { BottomAdBanner } from "@/components/BottomAdBanner";

const AgeCalculatorPage = () => {
  return (
    <>
      <Helmet>
        <title>Age Calculator - Calculate Your Exact Age Online | CalcHub</title>
        <meta 
          name="description" 
          content="Calculate your exact age in years, months, and days with our free online age calculator. Find out how old you are, calculate age difference, and discover total days lived. Perfect for birthdays, official documents, and knowing your precise age instantly." 
        />
        <meta name="keywords" content="age calculator, calculate age, age difference calculator, birthday calculator, how old am i, days calculator, years months days calculator, exact age calculator" />
        <link rel="canonical" href="https://yoursite.lovable.app/calculator/age" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <header className="bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Age Calculator</h1>
                <p className="text-muted-foreground mt-1">Discover your exact age in years, months, days, and even calculate total weeks, hours & minutes lived</p>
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
            <AgeCalculator />
          </article>

          <BottomAdBanner />

          <section className="bg-card rounded-xl shadow-sm p-6 border border-border mt-8">
            <h2 className="text-2xl font-bold mb-4">Age Calculator - Calculate Exact Age, Next Birthday & Life Statistics</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Our comprehensive age calculator provides precise age calculations in years, months, and days, plus valuable insights like total weeks lived, hours lived, minutes lived, and your next birthday countdown. Simply enter your birth date to discover your exact age, how many days until your next birthday, and fascinating life statistics. Perfect for birthday planning, official documents, age verification for admissions, insurance forms, and satisfying curiosity about your precise age and life milestones.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Comprehensive Age Calculation Features</h3>
              <p>
                This advanced age calculator goes beyond simple age calculation. It breaks down your age into multiple useful formats: years, months, and days for precise age determination, total weeks lived giving you perspective on your life journey, total months for administrative purposes, total hours and minutes for amazing life statistics. The calculator also displays your next birthday date and counts down exactly how many days remain until your special day. Whether it's today, tomorrow, or months away, you'll always know when to expect birthday celebrations.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Why Accurate Age Calculation Matters</h3>
              <p>
                Accurate age calculation is essential for numerous life situations. Students need precise age for school admissions and academic eligibility. Professionals require exact age for job applications and retirement planning. Parents track their children's growth milestones and development stages. Legal documents, insurance policies, and government forms often require exact age in specific formats. Our calculator handles all complexities automatically, including leap years, different month lengths (28, 29, 30, or 31 days), and proper date arithmetic, ensuring you get precise results that match official age calculation standards used worldwide.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Plan Your Next Birthday Celebration</h3>
              <p>
                The next birthday feature helps you plan celebrations in advance. Know exactly when your birthday falls (which day of the week), how many days you have to prepare, and never miss important birthday milestones. The countdown feature creates excitement as you watch days tick down to your special day. Parents can track their children's upcoming birthdays to plan parties, send invitations, and make arrangements. Whether planning a surprise party for someone else or organizing your own celebration, knowing the exact date and countdown helps ensure memorable celebrations. The calculator works perfectly on all devices - desktop, tablet, and mobile - so you can check your age and birthday countdown anytime, anywhere.
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default AgeCalculatorPage;
