import AppLayout from "@/components/AppLayout";
import GuardianCard from "@/components/GuardianCard";
import { Apple, Droplets, Flame, Wheat } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";

const nutrients = [
  { name: "Calories", current: 1450, goal: 2000, unit: "kcal", icon: Flame, color: "text-warning" },
  { name: "Protein", current: 65, goal: 90, unit: "g", icon: Wheat, color: "text-primary" },
  { name: "Water", current: 6, goal: 8, unit: "glasses", icon: Droplets, color: "text-primary" },
];

const meals = [
  { meal: "Breakfast", items: "Oatmeal with berries, green tea", calories: 350 },
  { meal: "Lunch", items: "Grilled chicken salad, whole wheat bread", calories: 520 },
  { meal: "Snack", items: "Greek yogurt, mixed nuts", calories: 280 },
  { meal: "Dinner", items: "Not logged yet", calories: 0 },
];

const API_BASE = "http://127.0.0.1:8000";

const NutritionPlanner = () => {
  const [plan, setPlan] = useState<{ breakfast: string; lunch: string; dinner: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const res = await fetch(`${API_BASE}/nutrition/plan`);
        if (!res.ok) {
          throw new Error("Failed to load nutrition plan");
        }
        const data = await res.json();
        setPlan(data);
      } catch (e: any) {
        setError(e.message || "Something went wrong");
      }
    };

    fetchPlan();
  }, []);

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Nutrition Planner</h1>
          <p className="text-muted-foreground mt-1">Track meals and nutritional intake.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {nutrients.map((n) => (
            <GuardianCard key={n.name} className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <n.icon className={`w-5 h-5 ${n.color}`} strokeWidth={1.5} />
                </div>
                <span className="text-sm font-medium text-foreground">{n.name}</span>
              </div>
              <div className="flex items-end gap-1 mb-3">
                <span className="text-2xl font-semibold tabular-nums text-foreground">{n.current}</span>
                <span className="text-sm text-muted-foreground mb-0.5">/ {n.goal} {n.unit}</span>
              </div>
              <Progress value={(n.current / n.goal) * 100} className="h-2" />
            </GuardianCard>
          ))}
        </div>

        <GuardianCard className="p-8" hover={false}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <Apple className="w-5 h-5 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-medium text-foreground tracking-tight">Today's Meals</h3>
          </div>
          <div className="space-y-3">
            {meals.map((meal) => (
              <div
                key={meal.meal}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-border/50"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{meal.meal}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{meal.items}</p>
                </div>
                {meal.calories > 0 && (
                  <span className="text-sm font-medium text-foreground tabular-nums">
                    {meal.calories} kcal
                  </span>
                )}
              </div>
            ))}
          </div>
        </GuardianCard>

        {plan && (
          <GuardianCard className="p-6" hover={false}>
            <h3 className="text-sm font-medium text-foreground mb-3">Backend Plan (from API)</h3>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>
                <span className="font-semibold text-foreground">Breakfast:</span> {plan.breakfast}
              </li>
              <li>
                <span className="font-semibold text-foreground">Lunch:</span> {plan.lunch}
              </li>
              <li>
                <span className="font-semibold text-foreground">Dinner:</span> {plan.dinner}
              </li>
            </ul>
          </GuardianCard>
        )}

        {error && (
          <p className="text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
    </AppLayout>
  );
};

export default NutritionPlanner;
