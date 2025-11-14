import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'wouter';
import { FileCheck, Shield, Lightbulb, TrendingUp, CheckCircle, Home } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function Rent() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center justify-center"
        style={{
          backgroundImage: 'url(/images/IMG_8976.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl lg:text-6xl font-serif font-bold mb-6">
              Find the Right NYC Rental, Without the Hassle
            </h1>
            <p className="text-xl mb-8 leading-relaxed">
              Clear criteria, fast approvals, and neighborhoods that fit your life and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/properties">
                <Button 
                  size="lg" 
                  className="bg-gold hover:bg-gold/90 text-white"
                  onClick={() => trackEvent('properties_click', { source: 'rent_hero' })}
                >
                  View Available Rentals
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10"
                  onClick={() => trackEvent('contact_click', { source: 'rent_hero' })}
                >
                  Get Help Finding a Rental
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Rental Application Process */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <FileCheck className="h-16 w-16 text-gold mx-auto mb-4" />
              <h2 className="text-4xl font-serif font-bold mb-4">The Rental Application Process</h2>
              <p className="text-xl text-gray-600">
                Understanding NYC rental requirements
              </p>
            </div>

            <Card className="bg-gradient-to-br from-gray-50 to-white">
              <CardContent className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  NYC landlords look for complete and clean applications. Credit scores of 700 or higher are common targets, some buildings allow lower with strong compensating factors. Income guidelines often require annual earnings of forty times the monthly rent, for example, $3,500 per month rent suggests $140,000 income.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Guarantors are common, many require eighty times rent and U.S. based tax returns. Expect application fees for credit and background checks, plus move in deposits or building fees. Security deposits are typically one month's rent when approved within standards.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  I will match your profile with buildings that fit your credit, income, and timing, and I will prepare your documents to move quickly once we find the right place.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Required Documents Checklist */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-center mb-12">Required Documents Checklist</h2>
            <Card>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">Photo ID</h3>
                      <p className="text-sm text-gray-600">Driver's license or passport</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">Proof of Income</h3>
                      <p className="text-sm text-gray-600">Recent pay stubs and prior year W-2 or tax returns</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">Recent Bank Statements</h3>
                      <p className="text-sm text-gray-600">Last 2-3 months of statements</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">Reference Letters</h3>
                      <p className="text-sm text-gray-600">Employment or landlord references</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">Credit Report</h3>
                      <p className="text-sm text-gray-600">Usually pulled by landlord or management</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold mb-1">Rental History</h3>
                      <p className="text-sm text-gray-600">Contact information for prior landlords</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* NYC Renter Rights */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Shield className="h-16 w-16 text-gold mx-auto mb-4" />
              <h2 className="text-4xl font-serif font-bold mb-4">NYC Renter Rights</h2>
              <p className="text-xl text-gray-600">
                Know your protections under NYC law
              </p>
            </div>

            <Card>
              <CardContent className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  You are protected by federal, state, and city fair housing laws. Security deposits are regulated, they must be held in a proper account, and itemized deductions apply. Lease renewal rules vary by building, rent stabilized units have specific renewal rights and limits on increases.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Review rider language carefully. If you think a listing or agent behavior violates fair housing, speak up. I will provide official NYC resources and direct you to the correct city pages for guidance.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  You deserve a fair, transparent process from search to move in.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Renter Tips */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <Lightbulb className="h-16 w-16 text-gold mx-auto mb-4" />
              <h2 className="text-4xl font-serif font-bold mb-4">Renter Tips</h2>
              <p className="text-xl text-gray-600">
                Expert advice for finding and securing your NYC rental
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">1</div>
                    <p className="text-gray-700">
                      Start your search 30 to 60 days before move in, inventory is most accurate within this window.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">2</div>
                    <p className="text-gray-700">
                      Budget for broker fees where applicable, typically one month's rent, ask early.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">3</div>
                    <p className="text-gray-700">
                      Read lease terms closely, riders and building rules matter.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">4</div>
                    <p className="text-gray-700">
                      Document apartment condition at move in with photos and a dated checklist.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">5</div>
                    <p className="text-gray-700">
                      Study the neighborhood at different hours, check transit, groceries, and noise.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">6</div>
                    <p className="text-gray-700">
                      Plan utilities and internet, confirm provider options in the building.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">7</div>
                    <p className="text-gray-700">
                      Get renter's insurance, it is inexpensive and often required.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">8</div>
                    <p className="text-gray-700">
                      Balance amenities with cost, do not pay for features you will not use.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Renters to Buyers Path */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <TrendingUp className="h-16 w-16 text-gold mx-auto mb-4" />
              <h2 className="text-4xl font-serif font-bold mb-4">Renters to Buyers Path</h2>
              <p className="text-xl text-gray-600">
                Build equity instead of paying rent
              </p>
            </div>

            <Card className="bg-gradient-to-br from-gold/5 to-gold/10 border-gold border-2">
              <CardContent className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Renting in NYC can be a smart bridge to ownership. I help you track neighborhoods, price trends, and savings targets. We review first time buyer programs and when it makes sense to explore condos, co-ops, or HDFC opportunities.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  If building equity fits your goals in the next twelve to twenty four months, we will map a simple plan and timeline. When you are ready, I will guide you from pre-approval to keys.
                </p>
                <div className="text-center">
                  <Link href="/buy">
                    <Button 
                      className="bg-gold hover:bg-gold/90 text-white"
                      onClick={() => trackEvent('buy_page_click', { source: 'rent_to_buy_section' })}
                    >
                      Explore Buying Options
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Home className="h-16 w-16 text-gold mx-auto mb-6" />
            <h2 className="text-4xl font-serif font-bold mb-6">Ready to Find Your NYC Rental?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Tell me your move in date and budget, I will curate options and get your application ready to win approval.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="bg-gold hover:bg-gold/90 text-white"
                  onClick={() => trackEvent('contact_click', { source: 'rent_cta' })}
                >
                  Start Your Search
                </Button>
              </Link>
              <a href="https://calendly.com/mcoste" target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10"
                  onClick={() => trackEvent('calendly_click', { source: 'rent_cta' })}
                >
                  Schedule Consultation
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
