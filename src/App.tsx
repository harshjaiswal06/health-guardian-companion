import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import SymptomChecker from "./pages/SymptomChecker.tsx";
import MedicineReminder from "./pages/MedicineReminder.tsx";
import NutritionPlanner from "./pages/NutritionPlanner.tsx";
import HospitalFinder from "./pages/HospitalFinder.tsx";
import HealthRecords from "./pages/HealthRecords.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/symptoms" element={<SymptomChecker />} />
          <Route path="/medicine" element={<MedicineReminder />} />
          <Route path="/nutrition" element={<NutritionPlanner />} />
          <Route path="/hospitals" element={<HospitalFinder />} />
          <Route path="/records" element={<HealthRecords />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
