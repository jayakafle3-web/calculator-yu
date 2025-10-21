import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BMICalculator } from "@/components/calculators/BMICalculator";
import { AdBanner } from "@/components/AdBanner";
import { BottomAdBanner } from "@/components/BottomAdBanner";

const BMICalculatorPage = () => {
  return (
    <>
      <Helmet>
        <title>BMI Calculator - Calculate Body Mass Index Online | CalcHub</title>
        <meta 
          name="description" 
          content="Calculate your Body Mass Index (BMI) instantly with our free online BMI calculator. Enter your height and weight to determine if you're underweight, normal weight, overweight, or obese. Get accurate health insights and understand your BMI category with detailed explanations." 
        />
        <meta name="keywords" content="BMI calculator, body mass index, BMI chart, calculate BMI, weight calculator, health calculator, obesity calculator, fitness calculator, ideal weight calculator" />
        <link rel="canonical" href="https://yoursite.lovable.app/calculator/bmi" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <header className="bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">BMI Calculator</h1>
                <p className="text-muted-foreground mt-1">Calculate your Body Mass Index instantly with our free, accurate, and easy-to-use BMI calculator tool</p>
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
            <BMICalculator />
          </article>

          <BottomAdBanner />

          <section className="bg-card rounded-xl shadow-sm p-6 border border-border mt-8">
            <h2 className="text-2xl font-bold mb-4">BMI Calculator - Calculate Your Body Mass Index for Better Health</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Our BMI (Body Mass Index) calculator helps you determine if your weight is healthy for your height using the internationally recognized formula: BMI = weight (kg) / height (m)². This simple yet effective health measurement tool is used by healthcare professionals worldwide to assess potential health risks related to body weight. Enter your weight and height to instantly calculate your BMI and understand your weight category - underweight, normal weight, overweight, or obese.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Understanding BMI Categories and Health Implications</h3>
              <p>
                BMI categories provide important health insights: A BMI below 18.5 indicates underweight status, which may suggest malnutrition or other health concerns requiring attention. Normal weight ranges from 18.5 to 24.9, representing the healthiest weight range for most adults with lowest health risks. Overweight is classified as 25 to 29.9, indicating increased risk for conditions like high blood pressure and diabetes. Obesity begins at BMI 30 and above, significantly increasing risks for heart disease, stroke, type 2 diabetes, and certain cancers.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">How to Use the BMI Calculator</h3>
              <p>
                Using our BMI calculator is simple and fast. Select your preferred unit system (Metric or Imperial), then choose your weight from the dropdown menu (available in both kilograms and pounds), and select your height (in centimeters or inches). Click the Calculate BMI button to instantly see your results displayed with color-coded categories for easy understanding. The calculator automatically handles all conversions and complex calculations, providing accurate results in seconds. Regular BMI checks help you track your fitness journey, set realistic weight goals, and maintain a healthy lifestyle.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Important Considerations About BMI</h3>
              <p>
                While BMI is a useful screening tool for general health assessment, it has limitations. BMI doesn't directly measure body fat percentage or account for muscle mass, bone density, and overall body composition. Athletes and bodybuilders may have higher BMI due to increased muscle mass, not excess fat. Elderly individuals may have lower BMI but higher body fat percentage. For comprehensive health assessment, BMI should be considered alongside other measurements like waist circumference, body fat percentage, and overall fitness level. Always consult healthcare professionals for personalized health advice and interpretation of your BMI results in context of your overall health status.
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default BMICalculatorPage;
