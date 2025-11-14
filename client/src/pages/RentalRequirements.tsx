import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FileText, DollarSign, CreditCard, CheckCircle2, 
  AlertCircle, Calendar, Shield, Home
} from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export default function RentalRequirements() {
  useEffect(() => {
    trackEvent('page_view', {
      page_title: 'NYC Rental Requirements Guide',
      page_location: window.location.href,
      page_path: '/rental-requirements'
    });
  }, []);

  const handleCTAClick = (action: string) => {
    trackEvent('cta_click', {
      source: 'rental_requirements',
      action: action
    });
  };

  const requiredDocs = [
    {
      category: "Employment Verification",
      items: [
        "Letter of Employment (start date, title, annual salary)",
        "Recent Pay Stubs"
      ]
    },
    {
      category: "Financial Documents",
      items: [
        "Bank Statements (last 1–3 months)",
        "W-2 Forms (last 1–2 years)"
      ]
    },
    {
      category: "Identification",
      items: [
        "Government-Issued Photo ID"
      ]
    },
    {
      category: "References",
      items: [
        "Previous Landlord Reference Letter(s)",
        "Personal or Professional References"
      ]
    },
    {
      category: "Additional for Self-Employed",
      items: [
        "Federal Tax Returns (last 1–2 years)",
        "Current P&L (Profit and Loss) Statements"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center"
        style={{
          backgroundImage: 'url(/images/hero-rental-requirements.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <div className="max-w-3xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              NYC Rental Requirements Guide
            </h1>
            <p className="text-xl mb-6">
              Critical financial requirements, document checklists, and regulatory limits governing the rental application process in New York City for 2025.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/properties">
                <Button size="lg" onClick={() => handleCTAClick('view_rentals')}>
                  <Home className="h-5 w-5 mr-2" />
                  View Rental Properties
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

      {/* Income Requirements */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Income Requirements</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* 40x Rule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <DollarSign className="h-6 w-6 mr-2 text-primary" />
                  The 40x Rule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-primary/10 rounded-lg border-2 border-primary">
                  <div className="text-sm text-muted-foreground mb-1">Required Annual Income</div>
                  <div className="text-2xl font-bold text-primary">40× Monthly Rent</div>
                </div>
                
                <p className="text-muted-foreground">
                  Landlords typically require the tenant's gross annual income to be equal to or greater than 40 times the monthly rent.
                </p>
                
                <div className="space-y-2">
                  <div className="text-sm font-semibold">Examples:</div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="p-2 bg-muted rounded">
                      <div className="text-muted-foreground">$2,500/mo rent</div>
                      <div className="font-semibold">$100,000/yr income</div>
                    </div>
                    <div className="p-2 bg-muted rounded">
                      <div className="text-muted-foreground">$3,000/mo rent</div>
                      <div className="font-semibold">$120,000/yr income</div>
                    </div>
                    <div className="p-2 bg-muted rounded">
                      <div className="text-muted-foreground">$4,000/mo rent</div>
                      <div className="font-semibold">$160,000/yr income</div>
                    </div>
                    <div className="p-2 bg-muted rounded">
                      <div className="text-muted-foreground">$5,000/mo rent</div>
                      <div className="font-semibold">$200,000/yr income</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Guarantor Requirements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Shield className="h-6 w-6 mr-2 text-primary" />
                  Guarantor Requirements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-amber-50 dark:bg-amber-950 rounded-lg border-2 border-amber-600">
                  <div className="text-sm text-muted-foreground mb-1">Guarantor Annual Income</div>
                  <div className="text-2xl font-bold text-amber-600">80-100× Monthly Rent</div>
                </div>
                
                <p className="text-muted-foreground">
                  If you don't meet the 40x income rule or minimum credit standard, a guarantor (co-signer) may be required.
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-muted-foreground">
                      Landlords often prefer guarantors who reside within the tri-state area (NY, NJ, CT)
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-semibold">Example:</div>
                  <div className="p-2 bg-muted rounded text-sm">
                    <div className="text-muted-foreground">$3,000/mo rent</div>
                    <div className="font-semibold">$240,000-$300,000/yr guarantor income</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Self-Employed */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2 text-primary" />
                Self-Employed Applicants
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Self-employed or non-employed persons face enhanced scrutiny due to variable income. Landlords may require:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Comprehensive evidence of significant liquid assets</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Prepayment of rent for 3 to 12 months as additional security</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Federal tax returns and current P&L statements</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Credit Score Requirements */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Credit Score Requirements</h2>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <CreditCard className="h-6 w-6 mr-2 text-primary" />
                Minimum Credit Score
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-6 bg-primary/10 rounded-lg border-2 border-primary">
                <div className="text-sm text-muted-foreground mb-1">Typical Minimum Score</div>
                <div className="text-3xl font-bold text-primary">700+</div>
              </div>

              <div>
                <div className="font-semibold mb-2">What Landlords Check:</div>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Large outstanding debts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>History of missed payments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Overall financial reliability</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-amber-50 dark:bg-amber-950 rounded-lg">
                <div className="font-semibold mb-2 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-amber-600" />
                  Lower Credit Score Options
                </div>
                <p className="text-sm text-muted-foreground">
                  Applicants with lower credit scores often rely on a guarantor, or may be asked to pay additional security deposits or pre-pay several months of rent.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-4">Required Documents Checklist</h2>
          <p className="text-muted-foreground mb-8">
            The application process requires submitting a comprehensive package to verify identity, employment, and financial status.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {requiredDocs.map((section, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-primary" />
                    {section.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Fees & Legal Limits */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Application Fees & Legal Limits</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Maximum Application Fee</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">$20</div>
                <p className="text-sm text-muted-foreground">
                  Per applicant. Landlord must provide receipt or copy of screening report.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Deposit Limit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">1 Month</div>
                <p className="text-sm text-muted-foreground">
                  Landlords cannot charge more than one month's rent for security deposit.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Deposit Return Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">14 Days</div>
                <p className="text-sm text-muted-foreground">
                  Landlord must return deposit within 14 days of tenancy end.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 text-primary" />
                FARE Act Impact (Effective June 11, 2025)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                The FARE Act prohibits brokers who represent the landlord from charging their fees to the tenant. The landlord becomes financially responsible for their own agent's commission. This eliminates the high upfront broker fee burden for renters.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Timeline & Process */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Application Timeline & Process</h2>
          
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Start Your Search</div>
                    <p className="text-sm text-muted-foreground">
                      Begin 30 to 45 days before your desired lease start date to allow time for apartment hunting and application processing.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Submit Complete Package</div>
                    <p className="text-sm text-muted-foreground">
                      Gather all required documents (employment verification, financial documents, ID, references) and submit a complete application package.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Application to Approval</div>
                    <p className="text-sm text-muted-foreground">
                      Typically takes several days once the complete package is submitted. Landlord will review credit, income, and references.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* NYC Renter Rights */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">NYC Renter Rights & Protections</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-primary" />
                  Tenant Protections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Security Deposit Limits</div>
                      <div className="text-sm text-muted-foreground">Cannot exceed one month's rent</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Mitigating Damages</div>
                      <div className="text-sm text-muted-foreground">Landlords must make best efforts to re-rent if you vacate early</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Notice Requirements</div>
                      <div className="text-sm text-muted-foreground">Landlords must notify tenants of rent increases &gt;5% or non-renewal</div>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Home className="h-5 w-5 mr-2 text-primary" />
                  Rent Stabilization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  While applicable only to certain buildings, rent-stabilized tenants have robust protections regarding:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Rent increase limits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Lease renewal rights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Eviction protections</span>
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
              Ready to Find Your NYC Rental?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss your rental requirements and find the perfect apartment that fits your budget and lifestyle.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/properties">
                <Button size="lg" onClick={() => handleCTAClick('view_rentals_bottom')}>
                  <Home className="h-5 w-5 mr-2" />
                  Browse Rentals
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
