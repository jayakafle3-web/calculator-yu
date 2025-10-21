import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Skeleton } from "@/components/ui/skeleton";

// Lazy load pages for better performance
const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const BasicCalculatorPage = lazy(() => import("./pages/BasicCalculatorPage"));
const BMICalculatorPage = lazy(() => import("./pages/BMICalculatorPage"));
const AgeCalculatorPage = lazy(() => import("./pages/AgeCalculatorPage"));
const DiscountCalculatorPage = lazy(() => import("./pages/DiscountCalculatorPage"));
const TipCalculatorPage = lazy(() => import("./pages/TipCalculatorPage"));
const LoanCalculatorPage = lazy(() => import("./pages/LoanCalculatorPage"));
const CurrencyConverterPage = lazy(() => import("./pages/CurrencyConverterPage"));
const LanguageTranslatorPage = lazy(() => import("./pages/LanguageTranslatorPage"));

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
    <div className="w-full max-w-4xl mx-auto px-6 space-y-4">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/calculator/basic" element={<BasicCalculatorPage />} />
              <Route path="/calculator/bmi" element={<BMICalculatorPage />} />
              <Route path="/calculator/age" element={<AgeCalculatorPage />} />
              <Route path="/calculator/discount" element={<DiscountCalculatorPage />} />
              <Route path="/calculator/tip" element={<TipCalculatorPage />} />
              <Route path="/calculator/loan" element={<LoanCalculatorPage />} />
              <Route path="/calculator/currency" element={<CurrencyConverterPage />} />
              <Route path="/translator/language" element={<LanguageTranslatorPage />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
