import AppLayout from "@/components/AppLayout";
import GuardianCard from "@/components/GuardianCard";
import { Button } from "@/components/ui/button";
import { Pill, Plus, CheckCircle2, Clock } from "lucide-react";
import { useState } from "react";
import { Progress } from "@/components/ui/progress";

interface Medication {
  id: number;
  name: string;
  dose: string;
  time: string;
  taken: boolean;
}

const initialMeds: Medication[] = [
  { id: 1, name: "Vitamin D3", dose: "1000 IU", time: "8:00 AM", taken: false },
  { id: 2, name: "Omega-3 Fish Oil", dose: "500mg", time: "1:00 PM", taken: false },
  { id: 3, name: "Multivitamin", dose: "1 tablet", time: "8:00 PM", taken: false },
  { id: 4, name: "Iron Supplement", dose: "65mg", time: "9:00 PM", taken: false },
];

const MedicineReminder = () => {
  const [meds, setMeds] = useState(initialMeds);

  const markTaken = (id: number) => {
    setMeds((prev) => prev.map((m) => (m.id === id ? { ...m, taken: true } : m)));
  };

  const takenCount = meds.filter((m) => m.taken).length;
  const progress = Math.round((takenCount / meds.length) * 100);

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground tracking-tight">Medicine Reminder</h1>
            <p className="text-muted-foreground mt-1">Track your daily medications.</p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" strokeWidth={1.5} />
            Add Medicine
          </Button>
        </div>

        <GuardianCard className="p-6" hover={false}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-foreground">Today's Progress</span>
            <span className="text-sm text-muted-foreground tabular-nums">{takenCount} of {meds.length}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </GuardianCard>

        <div className="space-y-3">
          {meds.map((med) => (
            <GuardianCard
              key={med.id}
              className={`p-5 transition-all ${med.taken ? "animate-pulse-success" : ""}`}
              hover={false}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    med.taken ? "bg-success/10" : "bg-primary/10"
                  }`}>
                    {med.taken ? (
                      <CheckCircle2 className="w-5 h-5 text-success" strokeWidth={1.5} />
                    ) : (
                      <Pill className="w-5 h-5 text-primary" strokeWidth={1.5} />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{med.name}</p>
                    <p className="text-sm text-muted-foreground">{med.dose}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-sm tabular-nums">{med.time}</span>
                  </div>
                  {!med.taken && (
                    <Button variant="success" size="sm" onClick={() => markTaken(med.id)}>
                      Mark Taken
                    </Button>
                  )}
                </div>
              </div>
            </GuardianCard>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default MedicineReminder;
