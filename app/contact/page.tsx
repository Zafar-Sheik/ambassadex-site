"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  Building2,
  User,
  MessageSquare,
  Shield,
} from "lucide-react";

type FormData = {
  name: string;
  email: string;
  organization: string;
  phone: string;
  subject: string;
  message: string;
  userType: "employer" | "jobseeker" | "general";
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const SUBJECT_OPTIONS = [
  "General Inquiry",
  "Employer Registration",
  "Job Seeker Registration",
  "Technical Support",
  "Billing Questions",
  "Partnership Opportunities",
  "Verification Process",
  "Platform Demo Request",
];

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    organization: "",
    phone: "",
    subject: "",
    message: "",
    userType: "general",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string>("");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject) {
      newErrors.subject = "Please select a subject";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In production, you would send to your backend:
      // const response = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });

      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        organization: "",
        phone: "",
        subject: "",
        message: "",
        userType: "general",
      });
    } catch (error) {
      setSubmitError("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleUserTypeChange = (type: FormData["userType"]) => {
    setFormData((prev) => ({ ...prev, userType: type }));
  };

  return (
    <div className="min-h-screen bg-[#f7fbfc]">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#111111] to-gray-800 text-white">
        <div className="section-padding py-12 md:py-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-gray-300">
              Get in touch with our team to learn more about our healthcare
              recruitment and roster management platform.
            </p>
          </div>
        </div>
      </div>

      <div className="section-padding py-12 md:py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-[#111111] mb-6">
                  Get in Touch
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#f0f7f0] p-3 rounded-lg">
                      <Mail className="text-[#59a52c]" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-600">info@ambassadex.co.za</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Response within 24 hours
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-[#f0f7f0] p-3 rounded-lg">
                      <Phone className="text-[#59a52c]" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Phone</h3>
                      <p className="text-gray-600">+27 64 902 1396</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Mon-Fri, 8am-5pm SAST
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-[#f0f7f0] p-3 rounded-lg">
                      <MapPin className="text-[#59a52c]" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Location</h3>
                      <p className="text-gray-600">Durban, South Africa</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Serving healthcare nationwide
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-[#f0f7f0] p-3 rounded-lg">
                      <Clock className="text-[#59a52c]" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Business Hours
                      </h3>
                      <p className="text-gray-600">Monday - Friday</p>
                      <p className="text-gray-600">8:00 AM - 5:00 PM SAST</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Emergency support available
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verification Notice */}
              <div className="bg-gradient-to-br from-[#111111] to-gray-800 text-white rounded-xl shadow-lg p-8">
                <div className="flex items-start space-x-4">
                  <Shield
                    className="text-[#59a52c] flex-shrink-0 mt-1"
                    size={24}
                  />
                  <div>
                    <h3 className="font-bold text-lg mb-2">
                      Verification Support
                    </h3>
                    <p className="text-gray-300 text-sm">
                      Need help with the verification process? Our team
                      specializes in assisting healthcare organizations and
                      professionals with platform verification requirements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {isSubmitted ? (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                <CheckCircle className="text-[#59a52c] w-16 h-16 mx-auto mb-6" />
                <h2 className="text-2xl font-bold text-[#111111] mb-4">
                  Message Sent Successfully!
                </h2>
                <p className="text-gray-600 mb-8">
                  Thank you for contacting Croogla. Our team will get back to
                  you within 24 hours. We look forward to helping you with your
                  healthcare staffing needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn-primary">
                    Send Another Message
                  </button>
                  <a href="/" className="btn-secondary">
                    Return Home
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-[#111111] mb-2">
                  Send us a Message
                </h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and our team will contact you shortly.
                </p>

                {submitError && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center space-x-2 text-red-700">
                      <AlertCircle size={20} />
                      <span>{submitError}</span>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* User Type Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      I am a:
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                      <button
                        type="button"
                        onClick={() => handleUserTypeChange("employer")}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.userType === "employer"
                            ? "border-[#59a52c] bg-[#f0f7f0]"
                            : "border-gray-200 hover:border-gray-300"
                        }`}>
                        <Building2
                          className={`mx-auto mb-2 ${
                            formData.userType === "employer"
                              ? "text-[#59a52c]"
                              : "text-gray-400"
                          }`}
                          size={24}
                        />
                        <span
                          className={`font-medium ${
                            formData.userType === "employer"
                              ? "text-[#111111]"
                              : "text-gray-600"
                          }`}>
                          Employer
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleUserTypeChange("jobseeker")}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.userType === "jobseeker"
                            ? "border-[#59a52c] bg-[#f0f7f0]"
                            : "border-gray-200 hover:border-gray-300"
                        }`}>
                        <User
                          className={`mx-auto mb-2 ${
                            formData.userType === "jobseeker"
                              ? "text-[#59a52c]"
                              : "text-gray-400"
                          }`}
                          size={24}
                        />
                        <span
                          className={`font-medium ${
                            formData.userType === "jobseeker"
                              ? "text-[#111111]"
                              : "text-gray-600"
                          }`}>
                          Job Seeker
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleUserTypeChange("general")}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.userType === "general"
                            ? "border-[#59a52c] bg-[#f0f7f0]"
                            : "border-gray-200 hover:border-gray-300"
                        }`}>
                        <MessageSquare
                          className={`mx-auto mb-2 ${
                            formData.userType === "general"
                              ? "text-[#59a52c]"
                              : "text-gray-400"
                          }`}
                          size={24}
                        />
                        <span
                          className={`font-medium ${
                            formData.userType === "general"
                              ? "text-[#111111]"
                              : "text-gray-600"
                          }`}>
                          General Inquiry
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.name ? "border-red-300" : "border-gray-300"
                        } focus:outline-none focus:ring-2 focus:ring-[#59a52c] focus:border-transparent`}
                        placeholder="John Smith"
                      />
                      {errors.name && (
                        <p className="mt-2 text-sm text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.email ? "border-red-300" : "border-gray-300"
                        } focus:outline-none focus:ring-2 focus:ring-[#59a52c] focus:border-transparent`}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <p className="mt-2 text-sm text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Organization */}
                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-sm font-medium text-gray-700 mb-2">
                        Organization / Facility
                      </label>
                      <input
                        type="text"
                        id="organization"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#59a52c] focus:border-transparent"
                        placeholder="Your healthcare facility name"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#59a52c] focus:border-transparent"
                        placeholder="+27 64 902 1396"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.subject ? "border-red-300" : "border-gray-300"
                      } focus:outline-none focus:ring-2 focus:ring-[#59a52c] focus:border-transparent`}>
                      <option value="">Select a subject</option>
                      {SUBJECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p className="mt-2 text-sm text-red-600">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.message ? "border-red-300" : "border-gray-300"
                      } focus:outline-none focus:ring-2 focus:ring-[#59a52c] focus:border-transparent`}
                      placeholder="Tell us about your healthcare staffing needs, questions about the platform, or any other inquiries..."
                    />
                    {errors.message && (
                      <p className="mt-2 text-sm text-red-600">
                        {errors.message}
                      </p>
                    )}
                    <p className="mt-2 text-sm text-gray-500">
                      Please include details about your facility type, staff
                      requirements, or verification needs if applicable.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full btn-primary flex items-center justify-center ${
                        isSubmitting ? "opacity-75 cursor-not-allowed" : ""
                      }`}>
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2" size={20} />
                          Send Message
                        </>
                      )}
                    </button>

                    <p className="mt-4 text-sm text-gray-600 text-center">
                      By submitting this form, you agree to our{" "}
                      <a
                        href="/privacy"
                        className="text-[#59a52c] hover:underline">
                        Privacy Policy
                      </a>{" "}
                      and consent to being contacted by our team.
                    </p>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-[#111111] mb-12">
            Frequently Asked Questions
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg text-[#111111] mb-3">
                How long does verification take?
              </h3>
              <p className="text-gray-600">
                Manual verification typically takes up to 24 hours. This
                includes identity validation, regulatory checks for healthcare
                professionals, and duplicate profile prevention.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg text-[#111111] mb-3">
                What healthcare facilities do you support?
              </h3>
              <p className="text-gray-600">
                We support all regulated healthcare environments including
                hospitals, clinics, pharmacies, laboratories, diagnostic
                centres, and allied health practices.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg text-[#111111] mb-3">
                Is there a free trial available?
              </h3>
              <p className="text-gray-600">
                No. We are a paid-access platform to ensure commitment and
                quality. All users require an active paid package before
                accessing platform features.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg text-[#111111] mb-3">
                Do you handle payroll processing?
              </h3>
              <p className="text-gray-600">
                Currently, the platform focuses on recruitment and operational
                roster management only. Payroll functionality may be introduced
                in a future platform phase.
              </p>
            </div>
          </div>
        </div>

        {/* Emergency Support Notice */}
        <div className="mt-12 bg-gradient-to-r from-[#111111] to-gray-800 text-white rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">
            Need Immediate Assistance?
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            For urgent verification issues or critical platform support, call
            our emergency support line available 24/7 for registered users.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Phone className="text-[#59a52c]" size={24} />
            <span className="text-xl font-semibold">+27 64 902 1396</span>
          </div>
        </div>
      </div>
    </div>
  );
}
