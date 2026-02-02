"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle, Shield, Users, Calendar } from "lucide-react";
import Link from "next/link";

export default function CTASection() {
  const [activeTab, setActiveTab] = useState<"employers" | "jobseekers">(
    "employers",
  );

  const employerBenefits = [
    "Find verified healthcare professionals",
    "Streamline recruitment process",
    "Manage operational rosters efficiently",
    "Access to regulated healthcare workforce",
    "Secure, compliant platform",
    "Reduce staffing gaps and costs",
  ];

  const jobSeekerBenefits = [
    "Connect with verified healthcare employers",
    "Access exclusive job opportunities",
    "Manage work schedules in one place",
    "Professional profile verification",
    "Secure communication channels",
    "Regulatory compliance assurance",
  ];

  return (
    <section className="section-padding py-12 md:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111111] mb-4">
            Ready to Transform Healthcare Staffing?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join South Africa's trusted healthcare recruitment and roster
            management platform
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg border border-gray-200 p-1 bg-white">
            <button
              onClick={() => setActiveTab("employers")}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === "employers"
                  ? "bg-[#59a52c] text-white shadow-sm"
                  : "text-gray-700 hover:text-[#59a52c]"
              }`}>
              <div className="flex items-center space-x-2">
                <BuildingIcon active={activeTab === "employers"} />
                <span>For Employers</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab("jobseekers")}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === "jobseekers"
                  ? "bg-[#59a52c] text-white shadow-sm"
                  : "text-gray-700 hover:text-[#59a52c]"
              }`}>
              <div className="flex items-center space-x-2">
                <UserIcon active={activeTab === "jobseekers"} />
                <span>For Job Seekers</span>
              </div>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Benefits Panel */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-[#111111] mb-6">
              {activeTab === "employers"
                ? "Employer Benefits"
                : "Job Seeker Benefits"}
            </h3>

            <div className="space-y-4 mb-8">
              {(activeTab === "employers"
                ? employerBenefits
                : jobSeekerBenefits
              ).map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle
                    className="text-[#59a52c] flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Features Icons */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
              <div className="text-center">
                <div className="bg-[#f0f7f0] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Shield className="text-[#59a52c]" size={24} />
                </div>
                <p className="text-sm font-medium">Verified Users</p>
              </div>
              <div className="text-center">
                <div className="bg-[#f0f7f0] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="text-[#59a52c]" size={24} />
                </div>
                <p className="text-sm font-medium">Secure Network</p>
              </div>
              <div className="text-center">
                <div className="bg-[#f0f7f0] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Calendar className="text-[#59a52c]" size={24} />
                </div>
                <p className="text-sm font-medium">Roster Tools</p>
              </div>
            </div>
          </div>

          {/* CTA Form Panel */}
          <div className="bg-gradient-to-br from-[#111111] to-gray-800 rounded-xl shadow-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-2">Get Started Today</h3>
            <p className="text-gray-300 mb-8">
              {activeTab === "employers"
                ? "Schedule a demo or sign up to access verified healthcare professionals"
                : "Create your verified profile and access exclusive healthcare opportunities"}
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#59a52c] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {activeTab === "employers"
                    ? "Organization Name"
                    : "Full Name"}
                </label>
                <input
                  type="text"
                  placeholder={
                    activeTab === "employers"
                      ? "Your healthcare facility"
                      : "Your full name"
                  }
                  className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#59a52c] focus:border-transparent"
                />
              </div>

              {activeTab === "employers" && (
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Facility Type
                  </label>
                  <select className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#59a52c] focus:border-transparent">
                    <option value="">Select facility type</option>
                    <option value="pharmacy">Pharmacy</option>
                    <option value="hospital">Hospital</option>
                    <option value="clinic">Clinic</option>
                    <option value="laboratory">Laboratory</option>
                    <option value="other">Other Healthcare Facility</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your needs..."
                  className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#59a52c] focus:border-transparent"
                />
              </div>

              <div className="space-y-4">
                <button className="w-full btn-primary !bg-[#59a52c] hover:!bg-[#4a8c24] flex items-center justify-center">
                  {activeTab === "employers"
                    ? "Request Employer Demo"
                    : "Start Application"}
                  <ArrowRight className="ml-2" size={20} />
                </button>

                <p className="text-sm text-gray-400 text-center">
                  By continuing, you agree to our{" "}
                  <Link
                    href="/terms"
                    className="text-[#59a52c] hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="text-[#59a52c] hover:underline">
                    Privacy Policy
                  </Link>
                </p>
              </div>
            </div>

            {/* Verification Notice */}
            <div className="mt-8 pt-8 border-t border-gray-700">
              <div className="flex items-start space-x-3">
                <Shield
                  className="text-[#59a52c] flex-shrink-0 mt-1"
                  size={20}
                />
                <div>
                  <h4 className="font-semibold mb-1">Verification Process</h4>
                  <p className="text-sm text-gray-400">
                    All users undergo manual verification (up to 24 hours)
                    including identity validation and regulatory checks before
                    platform access.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Alternative CTAs */}
        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
            <h4 className="font-bold text-lg mb-2">Need Help?</h4>
            <p className="text-gray-600 mb-4">
              Speak with our healthcare specialists
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center text-[#59a52c] font-medium hover:text-[#4a8c24]">
              Contact Support
              <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
            <h4 className="font-bold text-lg mb-2">View Packages</h4>
            <p className="text-gray-600 mb-4">Explore pricing and features</p>
            <Link
              href="/pricing"
              className="inline-flex items-center text-[#59a52c] font-medium hover:text-[#4a8c24]">
              See Plans
              <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
            <h4 className="font-bold text-lg mb-2">Read Documentation</h4>
            <p className="text-gray-600 mb-4">Learn how to use the platform</p>
            <Link
              href="/docs"
              className="inline-flex items-center text-[#59a52c] font-medium hover:text-[#4a8c24]">
              View Guides
              <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// Icon Components
function BuildingIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={active ? "text-white" : "text-gray-600"}>
      <path
        d="M19 21V5C19 3.89543 18.1046 3 17 3H7C5.89543 3 5 3.89543 5 5V21M19 21L21 21M19 21H14M5 21L3 21M5 21H10M9 6.99998H10M9 11H10M14 6.99998H15M14 11H15M10 21V16C10 15.4477 10.4477 15 11 15H13C13.5523 15 14 15.4477 14 16V21M10 21H14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={active ? "text-white" : "text-gray-600"}>
      <path
        d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
