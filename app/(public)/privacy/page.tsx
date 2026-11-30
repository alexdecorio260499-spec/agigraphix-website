import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Agigraphix Ltd Mauritius",
  description: "Privacy policy and data protection guidelines of Agigraphix Ltd, Mauritius.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen pt-12 pb-24 text-neutral-800">
      <div className="container mx-auto px-6 max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-semibold text-neutral-500 hover:text-agigraphix-red transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-red-50 text-agigraphix-red flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-agigraphix-red">
            Legal & Compliance
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-agigraphix-black mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm font-mono text-neutral-500 mb-10 pb-6 border-b border-gray-200">
          Last Updated: 2026 &middot; Agigraphix Ltd, 6 Wellington Street, Rose-Hill, Mauritius
        </p>

        <div className="space-y-8 text-neutral-700 leading-relaxed text-base">
          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-agigraphix-black mb-3">
              1. Overview
            </h2>
            <p>
              Agigraphix Ltd (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your privacy in compliance with the Mauritius Data Protection Act 2017 (DPA) and international standards. This Privacy Policy outlines how we collect, store, and process personal and commercial information submitted via our website and project enquiry forms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-agigraphix-black mb-3">
              2. Information We Collect
            </h2>
            <p className="mb-2">We collect information that you voluntarily provide when inquiring about our fabrication, signage, and printing services, including:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Full Name and Job Title</li>
              <li>Company or Entity Name</li>
              <li>Contact details (Email address, telephone number)</li>
              <li>Project briefs, architectural blueprints, vector graphics, and uploaded specifications</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-agigraphix-black mb-3">
              3. Purpose of Processing
            </h2>
            <p className="mb-2">Your information is used strictly for legitimate commercial purposes:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Generating accurate engineering, material, and fabrication quotations</li>
              <li>Coordinating technical reviews, prototyping, and on-site site visits</li>
              <li>Fulfilling manufacturing contracts and on-site installations across Mauritius</li>
              <li>Direct client correspondence regarding active projects and inquiries</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-agigraphix-black mb-3">
              4. Data Protection & Confidentiality
            </h2>
            <p>
              All proprietary artwork, architectural plans, and corporate identity files provided to Agigraphix Ltd remain confidential. We do not sell, rent, or trade client details or design intellectual property to any third parties. Access to client project documents is restricted to our internal estimating, production, and installation engineers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-agigraphix-black mb-3">
              5. Contact Us
            </h2>
            <p>
              If you have any questions regarding this Privacy Policy or wish to request data correction or deletion, please reach out directly:
            </p>
            <div className="mt-4 p-5 bg-neutral-50 rounded-xl border border-gray-200">
              <p className="font-bold text-neutral-900">Agigraphix Ltd</p>
              <p className="text-neutral-600 text-sm">6 Wellington Street, Rose-Hill, Mauritius</p>
              <p className="text-neutral-600 text-sm">Email: <a href="mailto:hello@agigraphix.mu" className="text-agigraphix-red hover:underline">hello@agigraphix.mu</a> &middot; Phone: +230 465 1111</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
