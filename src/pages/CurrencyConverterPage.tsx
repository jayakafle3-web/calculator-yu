import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { CurrencyConverter } from "@/components/calculators/CurrencyConverter";
import { AdBanner } from "@/components/AdBanner";
import { BottomAdBanner } from "@/components/BottomAdBanner";

export default function CurrencyConverterPage() {
  return (
    <>
      <Helmet>
        <title>Currency Converter - Convert Between Multiple Currencies | CalcHub</title>
        <meta name="description" content="Free online currency converter. Convert between USD, EUR, GBP, INR and more currencies with real-time exchange rates." />
        <meta name="keywords" content="currency converter, exchange rate calculator, money converter, forex calculator, USD to INR, EUR to USD" />
        <link rel="canonical" href="https://calchub.com/calculator/currency" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <header className="bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <Link to="/">
              <Button variant="outline" className="mb-4 text-red-500 font-bold hover:text-red-600 border-red-500 hover:border-red-600">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back Home
              </Button>
            </Link>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
              Currency Converter
            </h1>
            <p className="text-muted-foreground mt-2">
              Convert 50+ world currencies instantly - accurate exchange rates for USD, EUR, GBP, INR & more
            </p>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-8">
          <AdBanner />
          
          <article className="bg-card rounded-2xl shadow-lg p-8 border border-border mt-6">
            <CurrencyConverter />
          </article>

          <BottomAdBanner />

          <section className="bg-card rounded-xl shadow-sm p-6 border border-border mt-8">
            <h2 className="text-2xl font-bold mb-4">Currency Converter - Convert 50+ Currencies with Live Exchange Rates</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Our currency converter provides instant conversion between 50+ world currencies including major currencies like USD (US Dollar), EUR (Euro), GBP (British Pound), INR (Indian Rupee), JPY (Japanese Yen), and many more regional currencies from every continent. Whether you're planning international travel, shopping from foreign websites, conducting business transactions across borders, or simply curious about exchange rates, this tool delivers accurate conversions based on current market rates. The intuitive interface with currency symbols and full names makes selecting currencies quick and error-free for users worldwide.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">How to Use the Currency Converter</h3>
              <p>
                Using our currency converter is straightforward and fast. Enter the amount you want to convert, select your source currency (the currency you have), then select your target currency (the currency you want). Click the swap button to quickly reverse the conversion direction. The calculator instantly displays the converted amount along with the current exchange rate, showing exactly how much one unit of source currency equals in target currency. The conversion history feature lets you track previous conversions for reference, particularly useful when monitoring exchange rate fluctuations over time or comparing rates for multiple currencies simultaneously during travel or business planning.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Currency Conversion for International Activities</h3>
              <p>
                Currency conversion is essential for modern global activities. Travelers need to budget accurately by converting home currency to destination currencies before trips, ensuring sufficient funds for accommodations, dining, transportation, and activities without overspending or running short. Online shoppers converting prices from international e-commerce sites to local currency can make informed purchase decisions and compare prices across different countries. International businesses require accurate conversions for invoicing clients abroad, calculating profit margins on exports, budgeting for foreign operations, and managing multi-currency accounts. Forex traders and investors monitor exchange rates to identify profitable trading opportunities and time their currency exchanges strategically.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Understanding Exchange Rates</h3>
              <p>
                Exchange rates fluctuate constantly based on economic factors, political events, market demand, and global financial conditions. While our converter provides indicative rates for general planning and estimation, actual rates for transactions may vary depending on your bank, money exchange service, credit card provider, or financial institution. Banks typically charge transaction fees or offer slightly less favorable rates compared to interbank rates shown in currency converters. For actual financial transactions, especially large amounts, always verify current rates with your specific financial service provider. The converter supports both popular currency pairs like USD/EUR, GBP/USD, USD/INR, and less common pairs, making it versatile for users needing conversions between any supported currencies. Whether converting small amounts for travel expenses or large sums for business transactions, this tool provides quick estimates to help you plan budgets, compare costs, and understand the approximate value of money across different countries and regions worldwide.
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
