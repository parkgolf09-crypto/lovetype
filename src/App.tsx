import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./love-test/context/LanguageContext";
import StartScreen from "./love-test/components/StartScreen";
import TestScreen from "./love-test/components/TestScreen";
import ResultScreen from "./love-test/components/ResultScreen";
import LanguageSelector from "./love-test/components/LanguageSelector";
import HeroSection from "./love-test/components/HeroSection";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const LoveTestLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen gradient-love-soft font-body flex items-center justify-center p-4 md:p-8">
    <div className="w-full max-w-3xl mx-auto glass-card rounded-3xl shadow-2xl p-6 md:p-10 relative overflow-hidden">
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

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/test" element={<LoveTestLayout><TestScreen /></LoveTestLayout>} />
            <Route path="/result/:typeCode" element={<LoveTestLayout><ResultScreen /></LoveTestLayout>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
