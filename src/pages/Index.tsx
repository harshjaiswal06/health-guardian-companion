import { Heart, Activity, Footprints, Moon, Pill, Stethoscope, Apple, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import MetricCard from "@/components/MetricCard";
import GuardianCard from "@/components/GuardianCard";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const stagger = {
  animate: { transition: { staggerChildren: 0.05 } },
};

const medications = [
  { name: "Vitamin D3", dose: "1000 IU", time: "8:00 AM", taken: true },
  { name: "Omega-3", dose: "500mg", time: "1:00 PM", taken: false },
  { name: "Multivitamin", dose: "1 tablet", time: "8:00 PM", taken: false },
];

const quickActions = [
  { label: "Check Symptoms", icon: Stethoscope, href: "/symptoms" },
  { label: "Nutrition Plan", icon: Apple, href: "/nutrition" },
];

const Index = () => {
  return (
    <AppLayout>
      <motion.div variants={stagger} initial="initial" animate="animate" className="space-y-8 max-w-6xl">
        {/* Greeting */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">
            Your health, synthesized.
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's your health overview for today.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Heart Rate"
            value="72 BPM"
            subtitle="Stable"
            icon={Heart}
            trend="stable"
          />
          <MetricCard
            title="Blood Pressure"
            value="120/80"
            subtitle="Normal range"
            icon={Activity}
            trend="stable"
          />
          <MetricCard
            title="Steps Today"
            value="6,842"
            subtitle="68% of goal"
            icon={Footprints}
            trend="up"
          />
          <MetricCard
            title="Sleep"
            value="7.5 hrs"
            subtitle="Good quality"
            icon={Moon}
            trend="up"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Medicine Reminders */}
          <GuardianCard className="lg:col-span-2 p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Pill className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-medium text-foreground tracking-tight">
                  Medicine Reminder
                </h3>
              </div>
              <span className="text-xs text-muted-foreground tabular-nums">1 of 3 taken</span>
            </div>
            <div className="space-y-3">
              {medications.map((med) => (
                <div
                  key={med.name}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                    med.taken
                      ? "bg-success/5 border-success/20"
                      : "bg-secondary/30 border-border/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {med.taken ? (
                      <CheckCircle2 className="w-5 h-5 text-success" strokeWidth={1.5} />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">{med.name}</p>
                      <p className="text-xs text-muted-foreground">{med.dose}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground tabular-nums">{med.time}</p>
                    {!med.taken && (
                      <Button variant="success" size="sm" className="mt-1 h-7 text-xs">
                        Mark Taken
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>Daily Progress</span>
                <span className="tabular-nums">33%</span>
              </div>
              <Progress value={33} className="h-2" />
            </div>
          </GuardianCard>

          {/* Quick Actions */}
          <div className="space-y-4">
            <GuardianCard className="p-8">
              <h3 className="text-lg font-medium text-foreground tracking-tight mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((action) => (
                  <Button
                    key={action.label}
                    variant="outline"
                    className="w-full justify-start gap-3 h-12"
                  >
                    <action.icon className="w-[18px] h-[18px] text-primary" strokeWidth={1.5} />
                    {action.label}
                  </Button>
                ))}
              </div>
            </GuardianCard>

            <GuardianCard className="p-8">
              <h3 className="text-sm font-medium text-foreground mb-3">Health Score</h3>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-semibold text-primary tabular-nums">85</span>
                <span className="text-sm text-muted-foreground mb-1">/ 100</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Based on your recent activity and vitals</p>
              <div className="mt-4">
                <Progress value={85} className="h-2" />
              </div>
            </GuardianCard>
          </div>
        </div>
      </motion.div>
    </AppLayout>
  );
};

export default Index;
