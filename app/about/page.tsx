import { Target, Shield, Users, Calendar } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="section-padding py-12 md:py-20">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#111111] mb-6">
          About Ambassadex
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          South Africa's premier verification-first healthcare recruitment and
          operational roster management platform for regulated healthcare
          environments.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <Target className="text-[#59a52c] mb-4" size={32} />
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600">
            To transform healthcare staffing in South Africa by providing a
            secure, compliant platform that connects verified healthcare
            employers with qualified professionals while streamlining
            operational scheduling.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <Shield className="text-[#59a52c] mb-4" size={32} />
          <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
          <p className="text-gray-600">
            To become the trusted standard for healthcare recruitment and
            workforce management across all regulated healthcare environments in
            South Africa, ensuring compliance, security, and operational
            excellence.
          </p>
        </div>
      </div>

      {/* Core Principles */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Core Principles
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-[#f0f7f0] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="text-[#59a52c]" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">Verification-First</h3>
            <p className="text-gray-600">
              Every user undergoes thorough verification before platform access
            </p>
          </div>

          <div className="text-center">
            <div className="bg-[#f0f7f0] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-[#59a52c]" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">Trust & Security</h3>
            <p className="text-gray-600">
              Secure interactions between verified healthcare professionals and
              employers
            </p>
          </div>

          <div className="text-center">
            <div className="bg-[#f0f7f0] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="text-[#59a52c]" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">Operational Excellence</h3>
            <p className="text-gray-600">
              Integrated tools for efficient scheduling and workforce management
            </p>
          </div>
        </div>
      </div>

      {/* Platform Scope */}
      <div className="bg-gradient-to-r from-[#111111] to-gray-800 text-white p-8 rounded-xl">
        <h2 className="text-2xl font-bold mb-4">
          Platform Scope & Limitations
        </h2>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-[#59a52c] rounded-full mt-2"></div>
            <div>
              <h3 className="font-semibold">Operational Focus</h3>
              <p className="text-gray-300">
                The roster module is designed for operational coordination only
                and is not a human resources, payroll, or statutory employment
                system.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-[#59a52c] rounded-full mt-2"></div>
            <div>
              <h3 className="font-semibold">Package-Based Access</h3>
              <p className="text-gray-300">
                All employers and job seekers require an active paid package. No
                free access ensures commitment and quality.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-[#59a52c] rounded-full mt-2"></div>
            <div>
              <h3 className="font-semibold">Future Roadmap</h3>
              <p className="text-gray-300">
                Payroll functionality may be introduced as a future platform
                capability based on user needs and regulatory requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
