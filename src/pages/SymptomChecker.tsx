import AppLayout from "@/components/AppLayout";
import GuardianCard from "@/components/GuardianCard";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Stethoscope, AlertTriangle, MapPin } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type RiskLevel = "low" | "medium" | "high" | "unknown";

interface DiseaseMatch {
  name: string;
  riskLevel: RiskLevel;
  advice: string;
  description?: string;
  matchedSymptoms: string[];
}

const API_BASE = "http://127.0.0.1:8000";

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState<DiseaseMatch | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hospitals, setHospitals] = useState<
    { id: string; name: string; address?: string; rating?: number | null }[]
  >([]);
  const [loadingHospitals, setLoadingHospitals] = useState(false);
  const [hospitalError, setHospitalError] = useState<string | null>(null);

  const riskColors: Record<RiskLevel, string> = {
    low: "bg-success/10 text-success",
    medium: "bg-warning/10 text-warning",
    high: "bg-destructive/10 text-destructive",
    unknown: "bg-secondary/40 text-muted-foreground",
  };

  const handleAnalyze = async () => {
    try {
      setLoading(true);
      setError(null);
      setResult(null);

      const rawParts = symptoms
        .split(/,|\.|\n/gi)
        .map((s) => s.trim())
        .filter(Boolean);

      const payloadSymptoms = rawParts.length ? rawParts : [symptoms.trim()];

      const res = await fetch(`${API_BASE}/health/symptoms`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: payloadSymptoms }),
      });

      if (!res.ok) {
        throw new Error("Failed to analyze symptoms");
      }

      const data = await res.json();

      const mapped: DiseaseMatch = {
        name: data.possible_issue,
        riskLevel: (data.risk_level || "unknown") as RiskLevel,
        advice: data.advice,
        description: data.description,
        matchedSymptoms: data.matched_symptoms || [],
      };

      setResult(mapped);
    } catch (e: any) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleFindHospitals = () => {
    if (!navigator.geolocation) {
      setHospitalError("Geolocation is not supported by this browser.");
      return;
    }

    setHospitalError(null);
    setHospitals([]);
    setLoadingHospitals(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `${API_BASE}/hospitals/nearby?lat=${latitude}&lng=${longitude}&radius=5000`
          );
          if (!res.ok) {
            throw new Error("Failed to fetch nearby hospitals");
          }
          const data = await res.json();
          setHospitals(
            (data.results || []).map((h: any) => ({
              id: h.id,
              name: h.name,
              address: h.address,
              rating: typeof h.rating === "number" ? h.rating : null,
            }))
          );
        } catch (e: any) {
          setHospitalError(e.message || "Could not load hospitals");
        } finally {
          setLoadingHospitals(false);
        }
      },
      (err) => {
        setHospitalError(err.message || "Unable to access location");
        setLoadingHospitals(false);
      }
    );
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
            placeholder="E.g., fever, dry cough, loss of smell..."
            className="min-h-[120px] bg-secondary/20 border-transparent focus:bg-card focus:ring-2 focus:ring-primary/20 rounded-xl resize-none text-sm"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
          />
          <Button
            className="mt-4"
            size="lg"
            onClick={handleAnalyze}
            disabled={!symptoms.trim() || loading}
          >
            {loading ? "Analyzing..." : "Analyze Symptoms"}
          </Button>
        </GuardianCard>

        {error && (
          <GuardianCard className="p-4 border-destructive/40 bg-destructive/5">
            <p className="text-sm text-destructive">{error}</p>
          </GuardianCard>
        )}

        <AnimatePresence>
          {result && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
              className="space-y-4"
            >
              <h3 className="text-lg font-medium text-foreground tracking-tight">Likely Cause</h3>
              <GuardianCard className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                    <div>
                      <p className="font-medium text-foreground">{result.name}</p>
                      {result.description && (
                        <p className="text-xs text-muted-foreground mt-0.5">{result.description}</p>
                      )}
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${riskColors[result.riskLevel]}`}>
                    {result.riskLevel.charAt(0).toUpperCase() + result.riskLevel.slice(1)} Risk
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{result.advice}</p>
                {result.matchedSymptoms.length > 0 && (
                  <p className="text-xs text-muted-foreground mt-3">
                    Matched symptoms:{" "}
                    <span className="font-medium">
                      {result.matchedSymptoms.join(", ")}
                    </span>
                  </p>
                )}
              </GuardianCard>
              <Button
                variant="outline"
                className="gap-2"
                onClick={handleFindHospitals}
                disabled={loadingHospitals}
              >
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                {loadingHospitals ? "Finding..." : "Find Nearby Hospital"}
              </Button>
              {(hospitalError || hospitals.length > 0) && (
                <GuardianCard className="p-4 space-y-2">
                  {hospitalError && (
                    <p className="text-xs text-destructive">{hospitalError}</p>
                  )}
                  {hospitals.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-foreground">
                        Nearby hospitals (within ~5km):
                      </p>
                      <ul className="space-y-1">
                        {hospitals.map((h) => (
                          <li key={h.id} className="text-xs text-muted-foreground">
                            <span className="font-medium text-foreground">{h.name}</span>
                            {h.address && ` – ${h.address}`}
                            {typeof h.rating === "number" && ` • ⭐ ${h.rating.toFixed(1)}`}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </GuardianCard>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
};

export default SymptomChecker;
