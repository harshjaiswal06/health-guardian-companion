import AppLayout from "@/components/AppLayout";
import GuardianCard from "@/components/GuardianCard";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Stethoscope, AlertTriangle, MapPin } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const mockResults = [
  { condition: "Common Cold", likelihood: "High", risk: "low" as const },
  { condition: "Seasonal Allergies", likelihood: "Medium", risk: "low" as const },
  { condition: "Flu (Influenza)", likelihood: "Low", risk: "medium" as const },
];

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState("");
  const [showResults, setShowResults] = useState(false);

  const riskColors = {
    low: "bg-success/10 text-success",
    medium: "bg-warning/10 text-warning",
    high: "bg-destructive/10 text-destructive",
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Symptom Checker</h1>
          <p className="text-muted-foreground mt-1">Describe your symptoms for an AI-powered analysis.</p>
        </div>

        <GuardianCard className="p-8" hover={false}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-medium text-foreground tracking-tight">Describe Your Symptoms</h3>
          </div>
          <Textarea
            placeholder="E.g., I've had a headache and mild fever for the past two days, with occasional sneezing..."
            className="min-h-[120px] bg-secondary/20 border-transparent focus:bg-card focus:ring-2 focus:ring-primary/20 rounded-xl resize-none text-sm"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
          />
          <Button
            className="mt-4"
            size="lg"
            onClick={() => setShowResults(true)}
            disabled={!symptoms.trim()}
          >
            Analyze Symptoms
          </Button>
        </GuardianCard>

        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
              className="space-y-4"
            >
              <h3 className="text-lg font-medium text-foreground tracking-tight">Likely Causes</h3>
              {mockResults.map((result, i) => (
                <GuardianCard key={result.condition} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                      <div>
                        <p className="font-medium text-foreground">{result.condition}</p>
                        <p className="text-sm text-muted-foreground">Likelihood: {result.likelihood}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${riskColors[result.risk]}`}>
                      {result.risk.charAt(0).toUpperCase() + result.risk.slice(1)} Risk
                    </span>
                  </div>
                </GuardianCard>
              ))}
              <Button variant="outline" className="gap-2">
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                Find Nearby Hospital
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
};

export default SymptomChecker;
