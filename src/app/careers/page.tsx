import { Metadata } from "next";
import { Briefcase, MapPin, Clock, DollarSign } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers - RideShare+",
  description: "Join the RideShare+ team and help revolutionize transportation.",
};

const jobs = [
  { title: "Senior Frontend Engineer", dept: "Engineering", location: "San Francisco, CA", type: "Full-time", salary: "$120k - $180k" },
  { title: "Backend Engineer", dept: "Engineering", location: "Remote", type: "Full-time", salary: "$110k - $160k" },
  { title: "Product Manager", dept: "Product", location: "San Francisco, CA", type: "Full-time", salary: "$130k - $180k" },
  { title: "Customer Success Manager", dept: "Operations", location: "Los Angeles, CA", type: "Full-time", salary: "$60k - $80k" },
  { title: "Marketing Specialist", dept: "Marketing", location: "Remote", type: "Contract", salary: "$50k - $70k" },
];

export default function CareersPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Join Our Team</h1>
      <p className="text-lg text-[var(--foreground-muted)] mb-12">
        Help us build the future ofTransportation. We're growing fast and looking for passionate people.
      </p>

      <div className="card p-8 mb-12">
        <h2 className="text-2xl font-bold mb-4">Why RideShare+?</h2>
        <ul className="space-y-3">
          <li className="flex items-center gap-3">
            <Briefcase className="w-5 h-5 text-[var(--primary)]" />
            <span>Competitive salary and equity</span>
          </li>
          <li className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-[var(--primary)]" />
            <span>Flexible work hours</span>
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-[var(--primary)]" />
            <span>Remote-friendly culture</span>
          </li>
          <li className="flex items-center gap-3">
            <DollarSign className="w-5 h-5 text-[var(--primary)]" />
            <span>Health, dental, vision insurance</span>
          </li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mb-6">Open Positions</h2>
      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job.title} className="card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-lg">{job.title}</h3>
              <p className="text-[var(--foreground-muted)]">{job.dept} • {job.location}</p>
            </div>
            <div className="text-right">
              <p className="font-medium">{job.type}</p>
              <p className="text-[var(--foreground-muted)]">{job.salary}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}