import { HOW_IT_WORKS_STEPS } from "@/lib/constants";
import { FileText, UserCheck, CheckCircle, Calendar } from "lucide-react";

export default function HowItWorksPage() {
  return (
    <div className="section-padding py-12 md:py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#111111] mb-6">
          How Ambassadex Works
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          A simple, secure process designed specifically for South African
          healthcare recruitment
        </p>
      </div>

      {/* Steps */}
      <div className="max-w-4xl mx-auto">
        {HOW_IT_WORKS_STEPS.map((step, index) => (
          <div key={step.step} className="flex items-start mb-12">
            <div className="flex-shrink-0 w-12 h-12 bg-[#59a52c] text-white rounded-full flex items-center justify-center font-bold text-xl mr-6">
              {step.step}
            </div>
            <div className="flex-grow">
              <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
