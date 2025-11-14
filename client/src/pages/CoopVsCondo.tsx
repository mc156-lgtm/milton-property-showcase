import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Building2, DollarSign, FileText, Users, 
  CheckCircle2, XCircle, ArrowRight, Home 
} from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export default function CoopVsCondo() {
  useEffect(() => {
    trackEvent('page_view', {
      page_title: 'Co-op vs Condo Guide',
      page_location: window.location.href,
      page_path: '/coop-vs-condo'
    });
  }, []);

  const handleCTAClick = (action: string) => {
    trackEvent('cta_click', {
      source: 'coop_vs_condo_guide',
      action: action
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center"
        style={{
          backgroundImage: 'url(/images/hero-coop-condo.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <div className="max-w-3xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Co-op vs Condo in NYC
            </h1>
            <p className="text-xl mb-6">
              A comprehensive guide to understanding the fundamental differences between cooperatives and condominiums in the 2025 New York City real estate market.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/properties">
                <Button size="lg" onClick={() => handleCTAClick('view_properties')}>
                  <Building2 className="h-5 w-5 mr-2" />
                  View Properties
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" onClick={() => handleCTAClick('schedule_consultation')}>
                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Comparison */}
      <section className="py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Building2 className="h-6 w-6 mr-2 text-primary" />
                  Co-op
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="font-semibold text-lg mb-2">Best For:</div>
                  <p className="text-muted-foreground">
                    Long-term residents with significant liquid assets who prioritize lower purchase prices and stable communities.
                  </p>
                </div>
                <div>
                  <div className="font-semibold mb-2">Key Benefits:</div>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Up to 40% lower purchase price</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Lower closing costs (~2%)</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Property tax included in maintenance</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <div className="font-semibold mb-2">Key Drawbacks:</div>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <XCircle className="h-5 w-5 mr-2 text-red-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Strict board approval required</span>
                    </li>
                    <li className="flex items-start">
                      <XCircle className="h-5 w-5 mr-2 text-red-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">High financial requirements (DTI &lt;30%)</span>
                    </li>
                    <li className="flex items-start">
                      <XCircle className="h-5 w-5 mr-2 text-red-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Severe subletting restrictions</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Home className="h-6 w-6 mr-2 text-primary" />
                  Condo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="font-semibold text-lg mb-2">Best For:</div>
                  <p className="text-muted-foreground">
                    Investors, buyers seeking flexibility, or those without extensive post-closing liquid reserves.
                  </p>
                </div>
                <div>
                  <div className="font-semibold mb-2">Key Benefits:</div>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Maximum subletting flexibility</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Non-discretionary board approval</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Real property ownership (deed)</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <div className="font-semibold mb-2">Key Drawbacks:</div>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <XCircle className="h-5 w-5 mr-2 text-red-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Up to 40% higher purchase price</span>
                    </li>
                    <li className="flex items-start">
                      <XCircle className="h-5 w-5 mr-2 text-red-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Higher closing costs (4%–6%)</span>
                    </li>
                    <li className="flex items-start">
                      <XCircle className="h-5 w-5 mr-2 text-red-600 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">Separate property tax payments</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Comparison Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Detailed Comparison</CardTitle>
              <p className="text-muted-foreground">
                Side-by-side analysis of key features, requirements, and costs
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2">
                      <th className="text-left p-4 font-semibold">Feature</th>
                      <th className="text-left p-4 font-semibold">Condo</th>
                      <th className="text-left p-4 font-semibold">Co-op</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="p-4 font-medium">Ownership Structure</td>
                      <td className="p-4 text-muted-foreground">Ownership of specific unit via deed (real property)</td>
                      <td className="p-4 text-muted-foreground">Ownership of shares in corporation; residency via proprietary lease</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="p-4 font-medium">Price Differential</td>
                      <td className="p-4 text-muted-foreground">Up to 40% more expensive than comparable co-ops</td>
                      <td className="p-4 text-muted-foreground">Up to 40% less expensive than comparable condos</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-medium">Down Payment</td>
                      <td className="p-4 text-muted-foreground">Typically minimum 10%</td>
                      <td className="p-4 text-muted-foreground">Minimum 20%, often 30%–50%</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="p-4 font-medium">Board Approval</td>
                      <td className="p-4 text-muted-foreground">Non-discretionary (Right of First Refusal)</td>
                      <td className="p-4 text-muted-foreground">Discretionary; board can reject without reason</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-medium">Application Process</td>
                      <td className="p-4 text-muted-foreground">Board package required</td>
                      <td className="p-4 text-muted-foreground">Lengthy package + mandatory interview</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="p-4 font-medium">Financing Restrictions</td>
                      <td className="p-4 text-muted-foreground">Standard bank underwriting</td>
                      <td className="p-4 text-muted-foreground">Strict DTI &lt;30% (often &lt;25%)</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-medium">Subletting Rules</td>
                      <td className="p-4 text-muted-foreground">Highly flexible</td>
                      <td className="p-4 text-muted-foreground">Highly restricted (1–3 years initial occupancy required)</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="p-4 font-medium">Monthly Fees</td>
                      <td className="p-4 text-muted-foreground">HOA fees + separate property taxes</td>
                      <td className="p-4 text-muted-foreground">Maintenance (includes property taxes + underlying mortgage)</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-medium">Buyer Closing Costs</td>
                      <td className="p-4 text-muted-foreground">4%–6% (includes Mortgage Recording Tax)</td>
                      <td className="p-4 text-muted-foreground">~2% (exempt from MRT)</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="p-4 font-medium">Investment Property</td>
                      <td className="p-4 text-muted-foreground">Highly permissive</td>
                      <td className="p-4 text-muted-foreground">Strongly discouraged</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Financial Requirements */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Financial Requirements</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2" />
                  Debt-to-Income (DTI) Ratios
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  The key difference in underwriting lies in the co-op board's focus on the overall financial stability of the corporation, not just individual loan risk.
                </p>
                <div className="space-y-3">
                  <div className="p-4 bg-background rounded-lg">
                    <div className="font-semibold mb-1">Co-op Requirements</div>
                    <p className="text-sm text-muted-foreground">
                      Most co-op boards mandate DTI below <strong>30%</strong> of annual income. Stricter Manhattan buildings may require <strong>25%</strong> or less. More flexible buildings in Brooklyn and Queens may allow up to <strong>35%</strong>.
                    </p>
                  </div>
                  <div className="p-4 bg-background rounded-lg">
                    <div className="font-semibold mb-1">Condo Requirements</div>
                    <p className="text-sm text-muted-foreground">
                      Standard bank underwriting applies. DTI requirements are typically more flexible, following conventional mortgage guidelines.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Post-Closing Liquidity (PCL)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  This is the decisive requirement for co-op applicants and a critical differentiator from condos.
                </p>
                <div className="p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
                  <div className="font-semibold mb-2">Co-op PCL Requirement</div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Boards typically require buyers to retain liquid assets (cash, savings, stocks) equivalent to <strong>12–24 months</strong> of combined monthly mortgage and maintenance costs <em>after</em> all closing expenses and down payment.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    This financial cushion safeguards the building's economic stability and is often the reason qualified buyers are rejected.
                  </p>
                </div>
                <div className="p-4 bg-background rounded-lg">
                  <div className="font-semibold mb-1">Condo PCL</div>
                  <p className="text-sm text-muted-foreground">
                    No specific PCL requirements beyond standard mortgage qualification. Lenders focus on income, credit, and debt ratios.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Board Approval Process */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Board Approval Process</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Co-op Board Approval
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-900">
                  <div className="font-semibold text-red-900 dark:text-red-100 mb-2">
                    Discretionary & High-Risk
                  </div>
                  <p className="text-sm text-red-800 dark:text-red-200">
                    The board holds complete discretionary power and is not legally required to disclose reasons for rejection.
                  </p>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-semibold mb-1">Application Package</div>
                    <p className="text-sm text-muted-foreground">
                      Lengthy financial and personal application including tax returns, bank statements, employment verification, personal references, and board questionnaire.
                    </p>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Interview Required</div>
                    <p className="text-sm text-muted-foreground">
                      Mandatory in-person or virtual interview with the co-op board. Buyers must present themselves professionally and answer questions about finances, lifestyle, and building fit.
                    </p>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Timeline</div>
                    <p className="text-sm text-muted-foreground">
                      2–8 weeks from package submission to board decision. Some buildings require multiple rounds of review.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Condo Board Approval
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-900">
                  <div className="font-semibold text-green-900 dark:text-green-100 mb-2">
                    Non-Discretionary & Low-Risk
                  </div>
                  <p className="text-sm text-green-800 dark:text-green-200">
                    Board can only exercise "Right of First Refusal" by purchasing the unit themselves at the same terms.
                  </p>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-semibold mb-1">Application Package</div>
                    <p className="text-sm text-muted-foreground">
                      Standard board package required but less extensive than co-op. Typically includes financial statements and background check authorization.
                    </p>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Interview</div>
                    <p className="text-sm text-muted-foreground">
                      Usually not required. Some buildings may request a brief meet-and-greet, but it's not a formal approval interview.
                    </p>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Timeline</div>
                    <p className="text-sm text-muted-foreground">
                      1–3 weeks for board review. Process is typically faster and more predictable than co-op approval.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Decision Guide */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8 text-center">Which Should You Choose?</h2>
          
          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle className="text-2xl">Choose a Co-op if:</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      You prioritize a <strong>lower upfront purchase price</strong> (up to 40% savings)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      You plan to <strong>reside long-term</strong> (minimum 3+ years) and won't need to sublet
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      You possess <strong>significant liquid assets</strong> (12–24 months of carrying costs after closing)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      You meet <strong>strict DTI requirements</strong> (&lt;30% of annual income)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      You're comfortable with the <strong>board interview and approval process</strong>
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle className="text-2xl">Choose a Condo if:</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      Your primary goal is <strong>investment</strong> or you need <strong>maximum subletting flexibility</strong>
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      You <strong>don't have sufficient post-closing liquid reserves</strong> to meet co-op PCL requirements
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      You prefer <strong>real property ownership</strong> with a deed (easier to finance and sell)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      You want the <strong>fastest closing process</strong> with minimal board interference
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      You want to <strong>avoid discretionary board approval risk</strong> and mandatory interviews
                    </span>
                  </li>
                </ul>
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
              Ready to Make Your Decision?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss your specific situation and find the perfect NYC property for your needs.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/properties">
                <Button size="lg" onClick={() => handleCTAClick('view_properties_bottom')}>
                  <Building2 className="h-5 w-5 mr-2" />
                  Browse Properties
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" onClick={() => handleCTAClick('schedule_consultation_bottom')}>
                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
