import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./love-test/context/LanguageContext";
import StartScreen from "./love-test/components/StartScreen";
import TestScreen from "./love-test/components/TestScreen";
import ResultScreen from "./love-test/components/ResultScreen";
import LanguageSelector from "./love-test/components/LanguageSelector";
import HeroSection from "./love-test/components/HeroSection";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Products from "./pages/Products";
import Payment from "./pages/Payment";
import RefundPolicy from "./pages/RefundPolicy";
import Terms from "./pages/Terms";
import Support from "./pages/Support";
import Privacy from "./pages/Privacy";
import { recoverPendingOrders } from "./love-test/lib/iap";
import { useEffect } from "react";

const queryClient = new QueryClient();

const LoveTestLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-[100svh] gradient-love-soft font-body flex items-center justify-center p-4 md:p-8 safe-area-padding">
    <div className="w-full max-w-3xl mx-auto glass-card rounded-3xl shadow-2xl p-5 md:p-10 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-love-pink/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-36 h-36 rounded-full bg-love-lavender/20 blur-3xl pointer-events-none" />
      <LanguageSelector />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  </div>
);

const LandingPage = () => (
  <div className="bg-background">
    <HeroSection />
    <div id="love-test-section">
      <LoveTestLayout>
        <StartScreen />
      </LoveTestLayout>
    </div>
  </div>
);

const App = () => {
  useEffect(() => {
    recoverPendingOrders();
  }, []);

  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/test" element={<LoveTestLayout><TestScreen /></LoveTestLayout>} />
            <Route path="/result/:typeCode" element={<LoveTestLayout><ResultScreen /></LoveTestLayout>} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/refund" element={<RefundPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/support" element={<Support />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </HashRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
