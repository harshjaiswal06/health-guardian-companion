import AppLayout from "@/components/AppLayout";
import GuardianCard from "@/components/GuardianCard";
import { Button } from "@/components/ui/button";
import { Pill, Plus, CheckCircle2, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";

interface Medication {
  id: number;
  name: string;
  dose: string;
  time: string;
  taken: boolean;
}

interface BackendReminder {
  _id: string;
  name: string;
  time: string;
}

const initialMeds: Medication[] = [
  { id: 1, name: "Vitamin D3", dose: "1000 IU", time: "8:00 AM", taken: false },
  { id: 2, name: "Omega-3 Fish Oil", dose: "500mg", time: "1:00 PM", taken: false },
  { id: 3, name: "Multivitamin", dose: "1 tablet", time: "8:00 PM", taken: false },
  { id: 4, name: "Iron Supplement", dose: "65mg", time: "9:00 PM", taken: false },
];

const API_BASE = "http://127.0.0.1:8000";

const MedicineReminder = () => {
  const [meds, setMeds] = useState(initialMeds);
  const [backendReminders, setBackendReminders] = useState<BackendReminder[]>([]);
  const [loading, setLoading] = useState(false);

  const markTaken = (id: number) => {
    setMeds((prev) => prev.map((m) => (m.id === id ? { ...m, taken: true } : m)));
  };

  const takenCount = meds.filter((m) => m.taken).length;
  const progress = Math.round((takenCount / meds.length) * 100);

  const fetchReminders = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/reminder`);
      if (!res.ok) return;
      const data = await res.json();
      setBackendReminders(data);
    } finally {
      setLoading(false);
    }
  };

  const handleAddReminder = async () => {
    const name = window.prompt("Medicine name");
    if (!name) return;
    const time = window.prompt("Time (e.g. 8:00 AM)");
    if (!time) return;

    await fetch(`${API_BASE}/reminder`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, time }),
    });

    fetchReminders();
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground tracking-tight">Medicine Reminder</h1>
            <p className="text-muted-foreground mt-1">Track your daily medications.</p>
          </div>
          <Button className="gap-2" onClick={handleAddReminder}>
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

        <GuardianCard className="p-6" hover={false}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-foreground">Saved Reminders (from API)</span>
            {loading && <span className="text-xs text-muted-foreground">Loading...</span>}
          </div>
          {backendReminders.length === 0 ? (
            <p className="text-xs text-muted-foreground">No reminders saved yet.</p>
          ) : (
            <ul className="space-y-2">
              {backendReminders.map((r) => (
                <li key={r._id} className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{r.name}</span>
                  <span>{r.time}</span>
                </li>
              ))}
            </ul>
          )}
        </GuardianCard>
      </div>
    </AppLayout>
  );
};

export default MedicineReminder;
