import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="section-padding py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Link href="/" className="flex items-center space-x-2">
                <Image
                  src="/images/logo.png"
                  alt="Ambassadex logo"
                  width={150}
                  height={32}
                  priority
                />
              </Link>
            </div>
            <p className="text-gray-400">
              South African healthcare recruitment and operational roster
              management platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Employer Types */}
          <div>
            <h3 className="font-bold text-lg mb-4">For Employers</h3>
            <ul className="space-y-2 text-gray-400">
              <li>• Pharmacies</li>
              <li>• Hospitals & Clinics</li>
              <li>• Medical Centres</li>
              <li>• Laboratories</li>
              <li>• Allied Health</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-3">
                <Mail size={20} />
                <span>info@ambassadex.co.za</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={20} />
                <span>+27 64 902 1396</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={20} />
                <span>Durban, South Africa</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Ambassadex. All rights reserved.</p>
          <p className="mt-2 text-sm">
            Designed for regulated healthcare environments in South Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
