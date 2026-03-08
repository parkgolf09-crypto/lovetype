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
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const LoveTestLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 font-sans flex items-center justify-center p-4">
    <div className="w-full max-w-3xl mx-auto bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8">
      <LanguageSelector />
      {children}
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
            <Route path="/" element={<LoveTestLayout><StartScreen /></LoveTestLayout>} />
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
