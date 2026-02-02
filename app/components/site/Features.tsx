import {
  CheckCircle,
  Search,
  CalendarDays,
  FileCheck,
  Shield,
  Users,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Shield className="text-[#59a52c]" size={24} />,
      title: "Verification-First Platform",
      description:
        "All users undergo manual verification including identity validation and regulatory checks before platform access.",
    },
    {
      icon: <Search className="text-[#59a52c]" size={24} />,
      title: "Smart Search & Matching",
      description:
        "Find healthcare professionals or positions based on role, location, availability, and compensation requirements.",
    },
    {
      icon: <CalendarDays className="text-[#59a52c]" size={24} />,
      title: "Integrated Roster Management",
      description:
        "Shared calendars, live roster views, and controlled notifications for operational coordination.",
    },
    {
      icon: <FileCheck className="text-[#59a52c]" size={24} />,
      title: "Compliance-Aware Design",
      description:
        "Regulated roles require valid professional registration. Built for South African healthcare standards.",
    },
    {
      icon: <Users className="text-[#59a52c]" size={24} />,
      title: "Structured Recruitment",
      description:
        "Verified employer profiles and standardized candidate profiles with CV structure.",
    },
    {
      icon: <CheckCircle className="text-[#59a52c]" size={24} />,
      title: "Package-Based Access",
      description:
        "All users require active paid packages. No free access ensures quality and commitment.",
    },
  ];

  return (
    <section className="section-padding py-12 md:py-20 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#111111] mb-4">
          Platform Features
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Designed specifically for South African healthcare recruitment and
          operational management
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="p-6 rounded-xl border border-gray-200 hover:border-[#59a52c] transition-colors">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">{feature.icon}</div>
              <div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
