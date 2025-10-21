import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TipCalculator } from "@/components/calculators/TipCalculator";
import { AdBanner } from "@/components/AdBanner";
import { BottomAdBanner } from "@/components/BottomAdBanner";

const TipCalculatorPage = () => {
  return (
    <>
      <Helmet>
        <title>Tip Calculator - Calculate Restaurant Tips & Split Bills | CalcHub</title>
        <meta 
          name="description" 
          content="Calculate restaurant tips and split bills easily with our free tip calculator. Determine tip amount, total bill, and cost per person for any group size. Supports 15%, 18%, 20% quick tip options. Perfect for dining out, delivery services, and bill splitting among friends." 
        />
        <meta name="keywords" content="tip calculator, restaurant tip calculator, gratuity calculator, bill splitter, tip percentage calculator, split bill calculator, dining calculator, service charge calculator" />
        <link rel="canonical" href="https://yoursite.lovable.app/calculator/tip" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <header className="bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Tip Calculator</h1>
                <p className="text-muted-foreground mt-1">Calculate perfect tips & split bills easily - supports multiple tip percentages and group dining</p>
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
            <TipCalculator />
          </article>

          <BottomAdBanner />

          <section className="bg-card rounded-xl shadow-sm p-6 border border-border mt-8">
            <h2 className="text-2xl font-bold mb-4">Tip Calculator - Calculate Perfect Tips & Split Bills for Dining</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Our tip calculator takes the guesswork and awkwardness out of tipping at restaurants, cafes, bars, and service establishments. Calculate appropriate tip amounts, total bills including gratuity, and individual share when splitting bills among multiple people. Quick-select buttons for standard tipping percentages (15%, 18%, 20%) make decisions instant and stress-free, while custom percentage input accommodates any tipping scenario. Whether dining alone, with a date, or in large groups, this calculator ensures fair tip distribution and eliminates mathematical confusion at the end of meals.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">How to Use the Tip Calculator</h3>
              <p>
                Using our tip calculator is simple and intuitive. Start by entering your bill amount before tip, then either select a quick tip percentage (15%, 18%, or 20%) or enter a custom percentage based on service quality. If splitting the bill, enter the number of people sharing costs. The calculator instantly displays the tip amount, total amount to pay including tip, and the exact cost per person when splitting. This transparency eliminates confusion and ensures everyone pays their fair share without awkward manual calculations or arguments about who owes what at busy restaurants.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Understanding Tipping Etiquette</h3>
              <p>
                Tipping customs vary by location and service type, but general guidelines help ensure fair compensation for good service. Standard tips range from 15% for adequate service to 20% or more for exceptional service. Many restaurants in the United States expect 18-20% tips as service staff often rely on gratuities for significant portions of income. For delivery drivers, hair stylists, taxi drivers, and hotel staff, tips usually range from 10-20% depending on service quality and local customs. Our calculator makes it easy to adjust percentages based on your experience, location standards, and personal tipping philosophy.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Perfect for Every Dining Situation</h3>
              <p>
                This tip calculator excels in numerous scenarios beyond restaurant dining. Use it for food delivery orders to calculate appropriate driver tips, at salons and spas for service provider gratuities, during taxi or rideshare trips for driver tips, at hotels for housekeeping and bell service staff, for catering services at events, and any situation where tipping is customary. The bill-splitting feature proves invaluable for group dinners, business lunches where colleagues share costs, family celebrations with multiple payers, and friend gatherings where fair cost distribution matters. No more fumbling with phone calculators or doing mental math while others wait - get instant, accurate results that everyone can verify and agree upon, making payment processes smooth and transparent every single time.
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default TipCalculatorPage;
