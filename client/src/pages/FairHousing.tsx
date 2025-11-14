import { Building2, Scale, Shield, FileText } from "lucide-react";
import { APP_TITLE } from "@/const";

export default function FairHousing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center"
        style={{
          backgroundImage: 'url(/images/hero-fair-housing.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
              <Scale className="w-10 h-10" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Fair Housing Notice</h1>
            <p className="text-xl">
              {APP_TITLE} is committed to equal housing opportunity and compliance with all federal, state, and local fair housing laws.
            </p>
          </div>
        </div>
      </section>

      {/* Equal Housing Opportunity Logo */}
      <section className="py-12 bg-white border-b">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-4 p-8 bg-slate-50 rounded-lg">
              <img 
                src="https://www.hud.gov/sites/dfiles/PA/images/equalhousinglogo.png" 
                alt="Equal Housing Opportunity" 
                className="h-24 w-auto"
              />
              <div className="text-left">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Equal Housing Opportunity</h2>
                <p className="text-slate-600">
                  We are pledged to the letter and spirit of U.S. policy for the achievement of equal housing opportunity throughout the Nation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Federal Fair Housing Act */}
            <div className="bg-white rounded-lg shadow-sm border p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Federal Fair Housing Act</h2>
                  <p className="text-slate-600">Title VIII of the Civil Rights Act of 1968</p>
                </div>
              </div>
              
              <div className="prose max-w-none">
                <p className="text-slate-700 mb-4">
                  The Fair Housing Act prohibits discrimination in housing based on:
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    "Race",
                    "Color",
                    "National Origin",
                    "Religion",
                    "Sex (including gender identity and sexual orientation)",
                    "Familial Status",
                    "Disability"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <p className="text-slate-700">
                  This protection applies to the sale, rental, and financing of dwellings, and to other housing-related transactions.
                </p>
              </div>
            </div>

            {/* NYS Human Rights Law */}
            <div className="bg-white rounded-lg shadow-sm border p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">New York State Human Rights Law</h2>
                  <p className="text-slate-600">Executive Law Article 15</p>
                </div>
              </div>
              
              <div className="prose max-w-none">
                <p className="text-slate-700 mb-4">
                  New York State law provides additional protections beyond federal law, prohibiting discrimination based on:
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    "Age",
                    "Marital Status",
                    "Military Status",
                    "Sexual Orientation",
                    "Gender Identity or Expression",
                    "Source of Income (including Section 8)",
                    "Domestic Violence Victim Status",
                    "Lawful Occupation"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0" />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 my-6">
                  <p className="text-indigo-900 font-medium">
                    <strong>Important:</strong> In New York State, it is illegal to discriminate against tenants who use housing vouchers (Section 8) or other lawful sources of income.
                  </p>
                </div>
              </div>
            </div>

            {/* NYC Human Rights Law */}
            <div className="bg-white rounded-lg shadow-sm border p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">NYC Human Rights Law</h2>
                  <p className="text-slate-600">Administrative Code Title 8</p>
                </div>
              </div>
              
              <div className="prose max-w-none">
                <p className="text-slate-700 mb-4">
                  New York City provides the broadest protections in the nation, including all state and federal protected classes plus:
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    "Citizenship Status",
                    "Alienage",
                    "Partnership Status",
                    "Caregiver Status",
                    "Unemployment Status",
                    "Credit History (with exceptions)",
                    "Criminal Conviction History (with exceptions)"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="w-2 h-2 bg-purple-600 rounded-full flex-shrink-0" />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-purple-50 border-l-4 border-purple-600 p-4 my-6">
                  <p className="text-purple-900 font-medium mb-2">
                    <strong>NYC Fair Chance Act:</strong>
                  </p>
                  <p className="text-purple-800">
                    Landlords cannot ask about criminal history on rental applications or conduct background checks until after a conditional offer is made. Certain convictions cannot be considered.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Commitment */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Commitment</h2>
              <div className="space-y-4 text-slate-700">
                <p>
                  {APP_TITLE} is committed to ensuring equal access to housing for all individuals. We do not discriminate on the basis of any protected characteristic under federal, state, or local law.
                </p>
                <p>
                  All property listings, descriptions, and marketing materials are prepared in compliance with fair housing laws. We do not use language that expresses preference, limitation, or discrimination.
                </p>
                <p>
                  We welcome and encourage applications from all qualified individuals and families, regardless of protected characteristics.
                </p>
              </div>
            </div>

            {/* File a Complaint */}
            <div className="bg-white rounded-lg shadow-sm border p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">File a Housing Discrimination Complaint</h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-blue-600 pl-6">
                  <h3 className="font-bold text-lg text-slate-900 mb-2">U.S. Department of Housing and Urban Development (HUD)</h3>
                  <p className="text-slate-700 mb-3">
                    File online, by phone, or by mail within one year of the alleged discrimination.
                  </p>
                  <div className="space-y-2 text-slate-600">
                    <p><strong>Phone:</strong> 1-800-669-9777 (TTY: 1-800-927-9275)</p>
                    <p><strong>Website:</strong> <a href="https://www.hud.gov/fairhousing" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">www.hud.gov/fairhousing</a></p>
                  </div>
                </div>

                <div className="border-l-4 border-indigo-600 pl-6">
                  <h3 className="font-bold text-lg text-slate-900 mb-2">NYS Division of Human Rights</h3>
                  <p className="text-slate-700 mb-3">
                    File within one year of the alleged discrimination.
                  </p>
                  <div className="space-y-2 text-slate-600">
                    <p><strong>Phone:</strong> 1-888-392-3644</p>
                    <p><strong>Website:</strong> <a href="https://dhr.ny.gov" className="text-indigo-600 hover:underline" target="_blank" rel="noopener noreferrer">dhr.ny.gov</a></p>
                  </div>
                </div>

                <div className="border-l-4 border-purple-600 pl-6">
                  <h3 className="font-bold text-lg text-slate-900 mb-2">NYC Commission on Human Rights</h3>
                  <p className="text-slate-700 mb-3">
                    File within one year (or three years for gender-based harassment).
                  </p>
                  <div className="space-y-2 text-slate-600">
                    <p><strong>Phone:</strong> 311 (or 212-416-0197)</p>
                    <p><strong>Website:</strong> <a href="https://www.nyc.gov/cchr" className="text-purple-600 hover:underline" target="_blank" rel="noopener noreferrer">www.nyc.gov/cchr</a></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Disclosure Form */}
            <div className="bg-slate-50 rounded-lg border-2 border-slate-300 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">NYS Housing and Anti-Discrimination Notice</h2>
              <p className="text-slate-700 mb-6">
                New York State requires all real estate licensees to provide the following disclosure form (DOS-2156) to prospective buyers and tenants:
              </p>
              
              <div className="bg-white border rounded-lg p-6">
                <div className="text-center mb-4">
                  <p className="font-bold text-lg">NEW YORK STATE</p>
                  <p className="font-bold text-lg">DEPARTMENT OF STATE</p>
                  <p className="font-bold text-lg mb-4">DIVISION OF LICENSING SERVICES</p>
                  <p className="text-sm text-slate-600">Form DOS-2156 (Rev. 05/20)</p>
                </div>

                <h3 className="font-bold text-center text-xl mb-6">
                  NEW YORK STATE DISCLOSURE FORM FOR<br />
                  BUYER AND SELLER OF REAL PROPERTY
                </h3>

                <div className="space-y-4 text-sm text-slate-700">
                  <p className="font-bold">THIS IS NOT A CONTRACT</p>
                  
                  <p>
                    New York State law requires real estate licensees who are acting as agents of buyers or sellers of property to advise the potential buyers or sellers with whom they work of the nature of their agency relationship and the rights and obligations it creates.
                  </p>

                  <div className="bg-blue-50 border-l-4 border-blue-600 p-4 my-4">
                    <p className="font-bold mb-2">FAIR HOUSING NOTICE:</p>
                    <p>
                      It is illegal, pursuant to Article 15 of the Executive Law (Human Rights Law), for a real estate broker, real estate salesperson or employee or agent thereof to discriminate on the basis of age, race, creed, color, national origin, sexual orientation, gender identity or expression, military status, sex, disability, marital status, familial status, or source of lawful income in the sale, rental or leasing of housing accommodations, land, or commercial space, or in the provision of brokerage services related thereto.
                    </p>
                  </div>

                  <p className="text-xs text-slate-500 mt-6">
                    For the complete DOS-2156 disclosure form and additional information about agency relationships, please contact our office or visit the New York Department of State website.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
