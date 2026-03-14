import AppLayout from "@/components/AppLayout";
import GuardianCard from "@/components/GuardianCard";
import { MapPin, Phone, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const hospitals = [
  { name: "City General Hospital", distance: "1.2 km", rating: 4.5, phone: "+1 234-567-8901", hours: "24/7 Emergency", specialty: "General" },
  { name: "HealthCare Medical Center", distance: "2.8 km", rating: 4.2, phone: "+1 234-567-8902", hours: "6 AM - 10 PM", specialty: "Cardiology" },
  { name: "St. Mary's Clinic", distance: "3.5 km", rating: 4.7, phone: "+1 234-567-8903", hours: "8 AM - 8 PM", specialty: "Pediatrics" },
  { name: "Metro Urgent Care", distance: "4.1 km", rating: 4.0, phone: "+1 234-567-8904", hours: "24/7", specialty: "Urgent Care" },
];

const HospitalFinder = () => {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Hospital Finder</h1>
          <p className="text-muted-foreground mt-1">Find nearby hospitals and clinics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hospitals.map((h) => (
            <GuardianCard key={h.name} className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-medium text-foreground">{h.name}</h3>
                <div className="flex items-center gap-1 text-warning">
                  <Star className="w-4 h-4 fill-current" strokeWidth={1.5} />
                  <span className="text-sm tabular-nums">{h.rating}</span>
                </div>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" strokeWidth={1.5} />
                  <span>{h.distance} away • {h.specialty}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" strokeWidth={1.5} />
                  <span>{h.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                  <span className="tabular-nums">{h.phone}</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4 gap-2">
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                Get Directions
              </Button>
            </GuardianCard>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default HospitalFinder;
