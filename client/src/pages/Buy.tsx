import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'wouter';
import { CheckCircle, Home, FileText, Search, DollarSign, Key, Users, TrendingUp, Award, Download } from 'lucide-react';
import { APP_TITLE, getLoginUrl } from '@/const';
import { trackEvent } from '@/lib/analytics';

export default function Buy() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center justify-center"
        style={{
          backgroundImage: 'url(/images/luxint2.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl lg:text-6xl font-serif font-bold mb-6">
              Your NYC Home, With Confidence
            </h1>
            <p className="text-xl mb-8 leading-relaxed">
              From pre-approval to closing, I guide you through every step with clear strategy and local expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="bg-gold hover:bg-gold/90 text-white"
                  onClick={() => trackEvent('contact_click', { source: 'buy_hero' })}
                >
                  Schedule Consultation
                </Button>
              </Link>
              <Link href="/properties">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  View Properties
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Buying Process */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-center mb-4">The Buying Process</h2>
            <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              Navigate NYC real estate with a clear roadmap and expert guidance at every step
            </p>

            <div className="space-y-8">
              {/* Step 1 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-gold text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                      1
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <DollarSign className="h-6 w-6 text-gold" />
                        <h3 className="text-2xl font-bold">Get Pre-Approved</h3>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        Connect with a trusted lender to confirm budget, understand monthly costs, and lock a rate. A verified pre-approval strengthens your offer, sets realistic search parameters, and speeds up board and attorney review once we identify the right property.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 2 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-gold text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                      2
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Search className="h-6 w-6 text-gold" />
                        <h3 className="text-2xl font-bold">Define Your Criteria</h3>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        We prioritize needs versus wants, neighborhoods, building types, amenities, and commute. We clarify co-op versus condo fit, timing, and financial comfort. With a clear brief, I filter noise, surface strong candidates, and protect your time.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 3 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-gold text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                      3
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Home className="h-6 w-6 text-gold" />
                        <h3 className="text-2xl font-bold">Tour Properties</h3>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        We schedule efficient tours, in person or virtual, focused on value, building health, and resale outlook. I flag red flags, evaluate comps in real time, and explain board culture, fees, and policies so you can compare apples to apples.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 4 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-gold text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                      4
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <FileText className="h-6 w-6 text-gold" />
                        <h3 className="text-2xl font-bold">Make an Offer</h3>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        We use data, recent comps, seller motivation, and terms that win. I coordinate attorney, lender, and timing, negotiate credits or repairs, and structure contingencies that protect your interests without weakening your position.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 5 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-gold text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                      5
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Key className="h-6 w-6 text-gold" />
                        <h3 className="text-2xl font-bold">Close the Deal</h3>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        Your attorney drives due diligence. I coordinate board package, lender, appraisal, and management. We prepare for the interview if co-op, finalize logistics, schedule the walkthrough, and ensure you receive keys on time.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* NYC-Specific Considerations */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-center mb-12">NYC-Specific Considerations</h2>
            <Card>
              <CardContent className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Co-ops dominate large parts of the city, condos are more flexible but often pricier. Co-ops sell shares with a proprietary lease, condos transfer real property with a deed. Co-ops typically require higher down payments, stronger debt to income ratios, and substantial post closing liquidity.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Board approval is standard for co-ops, expect a detailed application, reference letters, tax returns, and an interview. Closing costs vary, condos include mortgage recording tax, title, and higher buyer costs. Co-ops often avoid mortgage recording tax when financing through a co-op loan, yet have application fees and move in deposits.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  HDFC and other affordable programs set income caps and resale rules, they can be excellent value if you qualify. I will help you evaluate each building's financials, house rules, and long term risks so your choice fits both lifestyle and balance sheet.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-center mb-12">Why Work With Me</h2>
            <Card className="bg-gradient-to-br from-gray-50 to-white border-gold border-2">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <Award className="h-12 w-12 text-gold mx-auto mb-3" />
                    <div className="text-3xl font-bold text-gold mb-1">25+</div>
                    <div className="text-sm text-gray-600">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <Home className="h-12 w-12 text-gold mx-auto mb-3" />
                    <div className="text-3xl font-bold text-gold mb-1">289+</div>
                    <div className="text-sm text-gray-600">Successful Rentals</div>
                  </div>
                  <div className="text-center">
                    <Users className="h-12 w-12 text-gold mx-auto mb-3" />
                    <div className="text-3xl font-bold text-gold mb-1">29</div>
                    <div className="text-sm text-gray-600">NYC Neighborhoods</div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed text-center">
                  Twenty five plus years representing NYC buyers means tough negotiations, clear communication, and efficient closings. I have completed 289 plus successful rentals that translate into real neighborhood intelligence across 29 NYC areas, useful when evaluating future resale and rental demand. Backed by Keller Williams NYC resources, proven vendor partners, and modern tools, I bring speed, clarity, and leverage to your search. My role is to protect your money, your time, and your options, while keeping the process predictable and low stress.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">What is the difference between a co-op and a condo?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Co-ops sell shares and grant a proprietary lease, condos transfer real property. Co-ops usually require higher down payments and board approval with an interview. Condos offer more flexibility with subletting and ownership, but closing costs are higher for buyers due to mortgage recording tax and title.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">How much do I need for a down payment in NYC?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Co-ops often require twenty to twenty five percent or more. Condos can be ten to twenty percent depending on lender and building rules. Post closing liquidity can matter, especially for co-ops. I will match your profile with buildings that fit your financing.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">What are closing costs in NYC?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Condos, two to four percent of purchase price for financed deals, higher price points may include mansion tax. Co-ops, often lower since there is no mortgage recording tax, but there are application, move in, and managing agent fees. I provide a line item estimate before offers.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">How long does the buying process take?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    With financing, typical timelines run eight to twelve weeks for condos, ten to fourteen weeks for co-ops given board review. Cash can close faster. Complexity, building response time, and attorney diligence affect duration.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Do I need a real estate attorney in NYC?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Yes. Attorneys negotiate the contract, handle due diligence, review building documents, and coordinate closing. I work closely with your attorney to keep momentum and resolve issues quickly.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-gold/10 to-gold/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">Ready to Buy in NYC?</h2>
            <p className="text-xl text-gray-700 mb-8">
              Schedule a consultation now and get a clear plan, a tailored search, and a winning offer strategy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="bg-gold hover:bg-gold/90 text-white"
                  onClick={() => trackEvent('contact_click', { source: 'buy_cta' })}
                >
                  Get Started Today
                </Button>
              </Link>
              <a href="https://calendly.com/mcoste" target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-gold text-gold hover:bg-gold/10"
                  onClick={() => trackEvent('calendly_click', { source: 'buy_cta' })}
                >
                  Schedule Consultation
                </Button>
              </a>
            </div>
            <div className="mt-8">
              <a 
                href="/downloads/buyer_guide.pdf" 
                download 
                className="inline-flex items-center gap-2 text-gold hover:text-gold/80 font-semibold"
                onClick={() => trackEvent('pdf_download', { file: 'buyer_guide', source: 'buy_page' })}
              >
                <Download className="h-5 w-5" />
                Download Free NYC Buyer's Guide (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
