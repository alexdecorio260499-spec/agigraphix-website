import { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Agigraphix Ltd Mauritius",
  description: "Terms and conditions for fabrication, signage, and printing services by Agigraphix Ltd.",
};

export default function TermsOfServicePage() {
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
            <FileText className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-agigraphix-red">
            Legal & Commercial Terms
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-agigraphix-black mb-4">
          Terms of Service
        </h1>
        <p className="text-sm font-mono text-neutral-500 mb-10 pb-6 border-b border-gray-200">
          Last Updated: 2026 &middot; Agigraphix Ltd, 6 Wellington Street, Rose-Hill, Mauritius
        </p>

        <div className="space-y-8 text-neutral-700 leading-relaxed text-base">
          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-agigraphix-black mb-3">
              1. Commercial Engagement
            </h2>
            <p>
              These Terms of Service govern all inquiries, quotations, material supply, fabrication, and installation services executed by Agigraphix Ltd (&quot;the Company&quot;). By commissioning a project, accepting an official quote, or issuing a purchase order, the Client agrees to be bound by these terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-agigraphix-black mb-3">
              2. Quotations, Artwork & Approval
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>All quotations are valid for 30 calendar days from the date of issue unless specified otherwise.</li>
              <li>Production commences only after written sign-off (digital or physical) of technical production proofs and confirmation of material specifications.</li>
              <li>The Client warrants that all artwork, corporate logos, and graphic materials supplied do not infringe on any third-party intellectual property rights.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-agigraphix-black mb-3">
              3. Production & On-Site Installation
            </h2>
            <p className="mb-2">
              Agigraphix Ltd prides itself on precision 100% in-house manufacturing at our Rose-Hill facility.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Lead times provided are estimates based on factory workflow, material availability, and site readiness.</li>
              <li>For on-site installations (illuminated pylons, architectural signage, event backdrops), the Client must ensure timely access, power points, and necessary site clearance.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-agigraphix-black mb-3">
              4. Warranty & Quality Assurance
            </h2>
            <p>
              All fabricated signage, acrylic displays, metal framework, and LED components are backed by our standard craftsmanship warranty against manufacturing defects. Detailed warranty coverage varies by material grade and indoor/outdoor environmental exposure, stated in each individual contract.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide text-agigraphix-black mb-3">
              5. Governing Law
            </h2>
            <p>
              These Terms are governed by and construed in accordance with the laws of the Republic of Mauritius. Any disputes arising in connection with our services shall be subject to the exclusive jurisdiction of the Courts of Mauritius.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
