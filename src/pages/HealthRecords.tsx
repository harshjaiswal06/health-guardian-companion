import AppLayout from "@/components/AppLayout";
import GuardianCard from "@/components/GuardianCard";
import { FileHeart, Download, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const records = [
  { title: "Annual Health Checkup", date: "2026-02-15", doctor: "Dr. Smith", type: "General" },
  { title: "Blood Test Results", date: "2026-01-22", doctor: "Lab Corp", type: "Laboratory" },
  { title: "Dental Examination", date: "2025-12-10", doctor: "Dr. Johnson", type: "Dental" },
  { title: "Eye Examination", date: "2025-11-05", doctor: "Dr. Lee", type: "Ophthalmology" },
];

const HealthRecords = () => {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground tracking-tight">Health Records</h1>
            <p className="text-muted-foreground mt-1">View and manage your medical records.</p>
          </div>
          <Button className="gap-2">
            <FileHeart className="w-4 h-4" strokeWidth={1.5} />
            Upload Record
          </Button>
        </div>

        <div className="space-y-3">
          {records.map((record) => (
            <GuardianCard key={record.title} className="p-5" hover={false}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <FileHeart className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{record.title}</p>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-xs text-muted-foreground">{record.doctor}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" strokeWidth={1.5} />
                        {record.date}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                    {record.type}
                  </span>
                  <Button variant="ghost" size="icon">
                    <Download className="w-4 h-4" strokeWidth={1.5} />
                  </Button>
                </div>
              </div>
            </GuardianCard>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default HealthRecords;
