import { ArrowRight, Shield, Users, Calendar } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="section-padding py-12 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111] mb-6">
            South African Healthcare{" "}
            <span className="text-[#59a52c]">Recruitment & Roster</span>{" "}
            Platform
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            A verification-first platform connecting healthcare employers with
            verified professionals. Featuring integrated roster management for
            operational scheduling in regulated healthcare environments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/employers"
              className="btn-primary inline-flex items-center justify-center">
              For Employers
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              href="/job-seekers"
              className="btn-secondary inline-flex items-center justify-center">
              For Job Seekers
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <Shield className="text-[#59a52c] mb-4" size={32} />
            <h3 className="font-bold text-lg mb-2">Verification-First</h3>
            <p className="text-gray-600">
              All users verified before platform access
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <Users className="text-[#59a52c] mb-4" size={32} />
            <h3 className="font-bold text-lg mb-2">Trusted Network</h3>
            <p className="text-gray-600">
              Verified healthcare professionals & employers
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <Calendar className="text-[#59a52c] mb-4" size={32} />
            <h3 className="font-bold text-lg mb-2">Roster Management</h3>
            <p className="text-gray-600">
              Integrated scheduling & coordination
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="w-8 h-8 bg-[#59a52c] rounded-lg mb-4"></div>
            <h3 className="font-bold text-lg mb-2">Compliance Ready</h3>
            <p className="text-gray-600">Designed for regulated environments</p>
          </div>
        </div>
      </div>
    </section>
  );
}
