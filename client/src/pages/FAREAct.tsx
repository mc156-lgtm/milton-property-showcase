import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle, FileText, Scale } from "lucide-react";
import { Link } from "wouter";

export default function FAREAct() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-700 text-white py-16">
        <div className="container">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Scale className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">FARE Act</h1>
            </div>
            <p className="text-xl text-amber-50">
              Fairness in Apartment Rental Expenses Act - Local Law 119 of 2024
            </p>
            <p className="mt-4 text-lg text-amber-100">
              Effective June 11, 2025
            </p>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="py-12 bg-amber-50">
        <div className="container">
          <Card className="border-amber-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-6 w-6 text-amber-600" />
                What is the FARE Act?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg">
                Local Law 119 of 2024, also known as the Fairness in Apartment Rental Expenses (FARE) Act:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Prohibits landlords from passing on to prospective tenants the fees of landlords' hired agents (brokers)</li>
                <li>Requires landlords to explicitly disclose all fees that tenants must pay to rent an apartment before tenants sign a rental agreement</li>
              </ul>
              <p className="text-sm text-gray-600 mt-4">
                The Law amends Chapter 4 of Title 20 of the New York City Administrative Code by adding Subchapter 15 entitled "RENTAL REAL ESTATE AGREEMENTS."
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            {/* FAQ 1 */}
            <Card>
              <CardHeader>
                <CardTitle>What kind of broker fees does the Law prohibit?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p>
                  The Law prohibits a <strong>landlord's agent</strong> from charging fees to prospective tenants. This includes <strong>listing agents</strong>.
                </p>
                <p>A landlord's agent represents the landlord in the rental of an apartment.</p>
                <p>A listing agent publishes apartment listings with the landlord's permission.</p>
                <div className="bg-blue-50 p-4 rounded-lg mt-4">
                  <p className="text-sm"><strong>Note:</strong> The Law does not prohibit landlords from charging fees to prospective tenants for background checks and credit checks. See subdivision 1 of section 238-a of the Real Property Law.</p>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg mt-2">
                  <p className="text-sm"><strong>Important:</strong> There is a rebuttable presumption that an agent who publishes a listing for the rental of an apartment does so with the permission or authorization of the landlord.</p>
                </div>
              </CardContent>
            </Card>

            {/* FAQ 2 */}
            <Card>
              <CardHeader>
                <CardTitle>Is a landlord liable for violations committed by the landlord's agent or a listing agent?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p>Yes. A landlord is liable if:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>the landlord's agent charges a fee to a tenant to rent an apartment; and/or</li>
                  <li>the listing agent charges a fee to a tenant to rent an apartment.</li>
                </ul>
                <div className="bg-amber-50 p-4 rounded-lg mt-4">
                  <p className="text-sm"><strong>Important:</strong> There is a rebuttable presumption that an agent who publishes a listing for the rental of an apartment does so with the permission or authorization of the landlord.</p>
                </div>
              </CardContent>
            </Card>

            {/* FAQ 3 */}
            <Card>
              <CardHeader>
                <CardTitle>Can landlords require tenants to use a specific agent to rent an apartment?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p>
                  <strong>No.</strong> Landlords or their agents can't condition the rental of an apartment on tenants retaining a particular agent.
                </p>
                <p>The Law also prohibits landlords from requiring tenants to retain a <strong>dual agent</strong>.</p>
                <p>A dual agent acts as both the tenant's agent and the landlord's agent.</p>
              </CardContent>
            </Card>

            {/* FAQ 4 */}
            <Card>
              <CardHeader>
                <CardTitle>Can anyone require tenants to hire a broker to rent an apartment?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p>
                  <strong>No.</strong> No one can condition the rental of an apartment on tenants hiring a broker, including a dual agent.
                </p>
                <p>
                  The Law prohibits requiring tenants to pay a broker to rent an apartment, even if the broker claims to be a tenant's broker.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg mt-4">
                  <p className="text-sm"><strong>Note:</strong> The Law does not prohibit:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4 mt-2 text-sm">
                    <li>tenants from choosing to hire their own broker and pay broker fees;</li>
                    <li>tenant brokers from advertising their services to tenants.</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* FAQ 5 */}
            <Card>
              <CardHeader>
                <CardTitle>What does the Law require regarding apartment rental advertising and disclosure?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p>In all advertisements or listings of rental apartments:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>no one can include an unlawful broker fee; and</li>
                  <li>all fees that prospective tenants must pay to rent an apartment must be disclosed in a clear and conspicuous manner.</li>
                </ul>
                <p className="mt-4">
                  In addition, landlords or their agents must give tenants an itemized written disclosure of all fees they must pay the landlord, or any person at the direction of the landlord, to rent an apartment. The fees must include a written description, and the tenant must sign the itemized disclosure before signing a lease. Landlords or their agents must keep the signed disclosure for three years and give a copy to the tenant.
                </p>
              </CardContent>
            </Card>

            {/* FAQ 6 */}
            <Card>
              <CardHeader>
                <CardTitle>What happens if landlords or their agents violate the Law?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p>
                  If the Department of Consumer and Worker Protection (DCWP) determines that a person violated the Law or applicable rules, DCWP will issue a summons detailing the violations and relevant sections of Law. The respondent will have an opportunity to appear before the NYC Office of Administrative Trials and Hearings (OATH) to respond to the summons.
                </p>
                <p>
                  If the charges are sustained, the violator will be issued a civil penalty and may be required to pay restitution for any illegal fees charged to tenants.
                </p>
                <p className="text-sm text-gray-600">
                  For more information about violations and penalties, see Title 6 of the Rules of the City of New York (6 RCNY) section 6-89.
                </p>
              </CardContent>
            </Card>

            {/* FAQ 7 */}
            <Card>
              <CardHeader>
                <CardTitle>Can landlords or their agents charge a broker fee if tenants signed a lease before the effective date of the Law?</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  <strong>No.</strong> As of June 11, 2025, the Law's effective date, landlords and their agents can't charge a tenant a broker fee. This prohibition applies even if the tenant signed a lease before June 11, 2025 and hadn't paid a broker fee yet.
                </p>
              </CardContent>
            </Card>

            {/* FAQ 8 */}
            <Card>
              <CardHeader>
                <CardTitle>Can an individual sue for a violation of the Law?</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  <strong>Yes.</strong> The Law creates a private cause of action, which allows individuals to sue in civil court.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 bg-gray-50">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Official Resources</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  FARE Act FAQs
                </CardTitle>
                <CardDescription>Official FAQ document from NYC DCWP</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <a href="/downloads/FARE_Act_FAQs.pdf" download>
                    Download PDF
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  FARE Act Brochure
                </CardTitle>
                <CardDescription>Available in 11 languages</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <a href="/downloads/FARE_Act_Brochure.pdf" download>
                    Download PDF
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-amber-600 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help Understanding Your Rights?</h2>
          <p className="text-xl text-amber-50 mb-8 max-w-2xl mx-auto">
            As a renter or landlord, it's important to understand how the FARE Act affects you. Contact us for guidance.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-amber-600">
              <Link href="/rent">View Rental Listings</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
