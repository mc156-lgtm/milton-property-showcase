import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Building2, Clock, DollarSign, CheckCircle2, AlertCircle
} from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export default function MortgageLenders() {
  useEffect(() => {
    trackEvent('page_view', {
      page_title: 'NYC Mortgage Lenders Comparison',
      page_location: window.location.href,
      page_path: '/mortgage-lenders'
    });
  }, []);

  const handleCTAClick = (action: string) => {
    trackEvent('cta_click', {
      source: 'mortgage_lenders',
      action: action
    });
  };

  const lenders = [
    { name: "Chase", rates: "6.1% – 6.6%", credit: "620+", down: "3%", coop: "Yes", specialty: "Jumbo Loans, DreaMaker Mortgage", timeline: "45-60", online: "Yes", rating: "High" },
    { name: "Bank of America", rates: "6.15% – 6.65%", credit: "620+", down: "3%", coop: "Yes", specialty: "Affordable Loan Solution", timeline: "45-60", online: "Yes", rating: "High" },
    { name: "Wells Fargo", rates: "6.2% – 6.7%", credit: "620+", down: "3%", coop: "Yes", specialty: "Conventional, Jumbo Loans", timeline: "45-60", online: "Yes", rating: "Medium" },
    { name: "Citi", rates: "6.1% – 6.6%", credit: "620+", down: "3%", coop: "Yes", specialty: "Relationship Pricing, Jumbo Loans", timeline: "45-60", online: "Yes", rating: "Medium" },
    { name: "TD Bank", rates: "6.2% – 6.7%", credit: "640+", down: "5%", coop: "Yes", specialty: "Co-op Share Loans, Low Down Payment", timeline: "45-60", online: "Yes", rating: "Medium" },
    { name: "Rocket Mortgage", rates: "6.26% – 6.75%", credit: "580–620", down: "0% – 3.5%", coop: "No/Limited", specialty: "Fast Closing, VA Loans", timeline: "30–45", online: "Yes", rating: "High" },
    { name: "Better.com", rates: "6.2% – 6.7%", credit: "620+", down: "3%", coop: "Limited", specialty: "Fast Digital Process", timeline: "30–45", online: "Yes", rating: "Medium" },
    { name: "New York Community Bank", rates: "6.2% – 6.8%", credit: "640+", down: "5%", coop: "Yes (Specialist)", specialty: "Local expertise, Co-op underwriting", timeline: "45-60", online: "Yes", rating: "N/A" },
    { name: "Guaranteed Rate", rates: "6.26% – 6.75%", credit: "620+", down: "3%", coop: "Yes", specialty: "Digital Mortgage Platform", timeline: "40–50", online: "Yes", rating: "High" },
    { name: "CrossCountry Mortgage", rates: "6.3% – 6.8%", credit: "620+", down: "3%", coop: "Yes", specialty: "Variety of Loan Products", timeline: "40–50", online: "Yes", rating: "High" },
    { name: "Fairway Independent Mortgage", rates: "6.3% – 6.8%", credit: "620+", down: "3%", coop: "Yes", specialty: "Specialty Programs", timeline: "40–50", online: "Yes", rating: "High" },
    { name: "Movement Mortgage", rates: "6.3% – 6.8%", credit: "620+", down: "3%", coop: "Yes", specialty: "Quick Underwriting", timeline: "30–45", online: "Yes", rating: "Medium" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center"
        style={{
          backgroundImage: 'url(/images/hero-mortgage.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <div className="max-w-3xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              NYC Mortgage Lenders Comparison
            </h1>
            <p className="text-xl mb-6">
              Compare top mortgage lenders for New York City real estate in 2025. Given the complexity of co-op board approvals and variable rates, local expertise is a critical factor in successful transactions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" onClick={() => handleCTAClick('get_pre_approved')}>
                  <Building2 className="h-5 w-5 mr-2" />
                  Get Pre-Approved
                </Button>
              </Link>
              <Link href="/coop-vs-condo">
                <Button variant="outline" size="lg" onClick={() => handleCTAClick('learn_coop_vs_condo')}>
                  Learn Co-op vs Condo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lender Comparison Table */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-4">Top Mortgage Lenders for NYC (2025)</h2>
          <p className="text-muted-foreground mb-8">
            Compare rates, credit requirements, down payment options, and co-op friendliness across major lenders.
          </p>
          
          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold">Lender</th>
                      <th className="text-left py-3 px-4 font-semibold">30-Yr Fixed Rate</th>
                      <th className="text-left py-3 px-4 font-semibold">Min. Credit</th>
                      <th className="text-left py-3 px-4 font-semibold">Min. Down</th>
                      <th className="text-left py-3 px-4 font-semibold">Co-op Friendly</th>
                      <th className="text-left py-3 px-4 font-semibold">Specialty</th>
                      <th className="text-left py-3 px-4 font-semibold">Closing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lenders.map((lender, index) => (
                      <tr key={index} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-semibold">{lender.name}</td>
                        <td className="py-3 px-4 text-muted-foreground">{lender.rates}</td>
                        <td className="py-3 px-4 text-muted-foreground">{lender.credit}</td>
                        <td className="py-3 px-4 text-muted-foreground">{lender.down}</td>
                        <td className="py-3 px-4">
                          {lender.coop.includes("Yes") ? (
                            <span className="px-2 py-1 bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 rounded text-xs">
                              {lender.coop}
                            </span>
                          ) : (
                            <span className="px-2 py-1 bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400 rounded text-xs">
                              {lender.coop}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{lender.specialty}</td>
                        <td className="py-3 px-4 text-muted-foreground">{lender.timeline} days</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Recommendations */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Lender Recommendations by Need</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Best for Co-op Purchases */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2 text-primary" />
                  Best for Co-op Purchases
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-primary/10 rounded border-l-4 border-primary">
                    <div className="font-semibold mb-1">TD Bank / New York Community Bank</div>
                    <p className="text-sm text-muted-foreground">
                      Co-op transactions require lenders with deep local knowledge of board approval process, strict DTI requirements (often &lt;30%), and PCL thresholds (12–24 months of reserves).
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      Local banks and specialized mortgage brokers are often indispensable for successfully navigating co-op board financial vetting.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Best for First-Time Buyers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2 text-primary" />
                  Best for First-Time Buyers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-primary/10 rounded border-l-4 border-primary">
                    <div className="font-semibold mb-1">Rocket Mortgage</div>
                    <p className="text-sm text-muted-foreground">
                      Offers lower minimum credit scores (down to 580) and lowest down payment options (0% to 3.5%). However, co-op boards may prefer more conventional financing.
                    </p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded border-l-4 border-primary">
                    <div className="font-semibold mb-1">FHLBNY Members (Local Banks)</div>
                    <p className="text-sm text-muted-foreground">
                      Buyers who qualify based on income (often up to 80% of Area Median Income) can access down payment and closing cost assistance through Federal Home Loan Bank of New York programs.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Best for Fast Closings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-primary" />
                  Best for Fast Closings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-primary/10 rounded border-l-4 border-primary">
                    <div className="font-semibold mb-1">Rocket Mortgage / Movement Mortgage</div>
                    <p className="text-sm text-muted-foreground">
                      Digital-first lenders with streamlined underwriting often promise faster closing timelines (as low as 30–45 days).
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      For NYC transactions, especially co-ops, closing speed is frequently dictated by the building's board approval process, not the lender's efficiency.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Best for Low Down Payment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 mr-2 text-primary" />
                  Best for Low Down Payment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-primary/10 rounded border-l-4 border-primary">
                    <div className="font-semibold mb-1">Rocket Mortgage / Chase / Bank of America</div>
                    <p className="text-sm text-muted-foreground">
                      Most major institutions offer conventional loan programs allowing down payments as low as 3%–3.5% of purchase price.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      For the majority of co-op buildings in NYC, the minimum down payment requirement mandated by the board itself is typically <strong>20%</strong> or higher, regardless of lender guidelines.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pre-Approval Tips */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Pre-Approval Essentials</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Credit Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">620+</div>
                <p className="text-sm text-muted-foreground">
                  Minimum credit score for most conventional loans. Higher scores (740+) qualify for better rates.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Debt-to-Income</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">&lt;30%</div>
                <p className="text-sm text-muted-foreground">
                  Co-op boards often require DTI ratios below 30%, stricter than conventional loan limits (43%).
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Post-Closing Liquidity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">12-24 mo</div>
                <p className="text-sm text-muted-foreground">
                  Co-op boards typically require 12–24 months of reserves (maintenance + mortgage payments) after closing.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Pre-Approved?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's connect you with the right lender for your NYC property purchase. I'll guide you through the pre-approval process and co-op board requirements.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" onClick={() => handleCTAClick('schedule_consultation_bottom')}>
                  Schedule Consultation
                </Button>
              </Link>
              <Link href="/coop-vs-condo">
                <Button variant="outline" size="lg" onClick={() => handleCTAClick('learn_more_bottom')}>
                  Learn Co-op vs Condo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
