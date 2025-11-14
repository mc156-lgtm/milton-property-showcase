import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'wouter';
import { Camera, TrendingUp, DollarSign, Users, FileText, Key, Award, Target, Megaphone, Download } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function Sell() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center justify-center"
        style={{
          backgroundImage: 'url(/images/parkslope.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl lg:text-6xl font-serif font-bold mb-6">
              Sell With Confidence, Close With Certainty
            </h1>
            <p className="text-xl mb-8 leading-relaxed">
              Pricing, presentation, and negotiation designed to maximize your NYC sale price and minimize days on market.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="bg-gold hover:bg-gold/90 text-white"
                  onClick={() => trackEvent('contact_click', { source: 'sell_hero' })}
                >
                  Get Free Market Analysis
                </Button>
              </Link>
              <a href="https://calendly.com/mcoste" target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10"
                  onClick={() => trackEvent('calendly_click', { source: 'sell_hero' })}
                >
                  Schedule Consultation
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* My Marketing Plan */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <Megaphone className="h-16 w-16 text-gold mx-auto mb-4" />
              <h2 className="text-4xl font-serif font-bold mb-4">My Marketing Plan</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive strategy to showcase your property and attract qualified buyers
              </p>
            </div>

            <Card className="bg-gradient-to-br from-gray-50 to-white">
              <CardContent className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Great marketing starts with positioning. I prepare your home with proven checklists, light improvements where ROI makes sense, and professional media that stands out. I maintain a portfolio of 2,393 property photos, plus cinematic video and Matterport 3D tours that convert online interest into qualified showings.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  We launch with targeted digital ads, optimized MLS distribution, and compelling copy. Your listing reaches buyers on major portals, broker networks, and curated social audiences. I run paid and organic campaigns, capture leads, and follow up immediately. Email marketing to active buyers and brokers surfaces private interest early.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Open houses are scheduled to maximize traffic patterns, with clear sign in and feedback loops that improve week two strategy. I analyze engagement signals, refine pricing if needed, and negotiate with precise terms that protect you. Throughout, you get transparent reporting and a single point of accountability until closing.
                </p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <Card>
                <CardContent className="p-6 text-center">
                  <Camera className="h-12 w-12 text-gold mx-auto mb-3" />
                  <h3 className="font-bold mb-2">Professional Media</h3>
                  <p className="text-sm text-gray-600">Photos, video, and 3D tours from my portfolio of 2,393 properties</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Target className="h-12 w-12 text-gold mx-auto mb-3" />
                  <h3 className="font-bold mb-2">Targeted Marketing</h3>
                  <p className="text-sm text-gray-600">Digital ads, MLS optimization, and broker outreach</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-gold mx-auto mb-3" />
                  <h3 className="font-bold mb-2">Open House Strategy</h3>
                  <p className="text-sm text-gray-600">Maximize traffic and gather actionable feedback</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Strategy */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <TrendingUp className="h-16 w-16 text-gold mx-auto mb-4" />
              <h2 className="text-4xl font-serif font-bold mb-4">Pricing Strategy</h2>
              <p className="text-xl text-gray-600">
                Data-driven approach to maximize your sale price
              </p>
            </div>

            <Card>
              <CardContent className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  I build a Comparative Market Analysis that aligns condition, line, view, building financials, and recent absorption. We study competing inventory and pending deals, not just solds. Price to drive the first two weeks of traffic, the most important window in NYC.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Overpricing suppresses activity, invites stale status, and weakens leverage. We can use tier strategies, psychological breakpoints, and strategic underpricing when auction dynamics are likely.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  When multiple offers appear, I manage process, verify buyer strength, and structure terms, credits, and timelines that deliver certainty and price.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Selling Process */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-center mb-12">The Selling Process</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Step 1 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gold text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">1</div>
                    <h3 className="text-xl font-bold">Property Valuation</h3>
                  </div>
                  <p className="text-gray-700">
                    We review comps, condition, building health, and buyer profile, then set a target price and strategy with clear milestones.
                  </p>
                </CardContent>
              </Card>

              {/* Step 2 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gold text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">2</div>
                    <h3 className="text-xl font-bold">Prepare Your Home</h3>
                  </div>
                  <p className="text-gray-700">
                    Execute a focused prep plan, paint, lighting, repairs, and light staging. Small changes can add meaningful value.
                  </p>
                </CardContent>
              </Card>

              {/* Step 3 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gold text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">3</div>
                    <h3 className="text-xl font-bold">Professional Marketing</h3>
                  </div>
                  <p className="text-gray-700">
                    Capture photos, video, and 3D, write strong copy, and launch coordinated digital distribution and broker outreach.
                  </p>
                </CardContent>
              </Card>

              {/* Step 4 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gold text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">4</div>
                    <h3 className="text-xl font-bold">Showings and Open Houses</h3>
                  </div>
                  <p className="text-gray-700">
                    Schedule to maximize qualified traffic, manage access, collect feedback, and adjust tactics based on response.
                  </p>
                </CardContent>
              </Card>

              {/* Step 5 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gold text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">5</div>
                    <h3 className="text-xl font-bold">Negotiate Offers</h3>
                  </div>
                  <p className="text-gray-700">
                    Verify buyer strength, compare net terms, control timelines, and negotiate credits or repairs to protect your bottom line.
                  </p>
                </CardContent>
              </Card>

              {/* Step 6 */}
              <Card className="border-l-4 border-gold">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gold text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">6</div>
                    <h3 className="text-xl font-bold">Close the Sale</h3>
                  </div>
                  <p className="text-gray-700">
                    Coordinate attorneys, lender, board or managing agent, and building requirements. Keep docs, payoffs, and logistics on track.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* NYC Seller Considerations */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-center mb-12">NYC Seller Considerations</h2>
            <Card>
              <CardContent className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  Co-op boards may require buyer interviews and financial vetting, so allow time for package preparation and approval. Flip taxes can apply in certain buildings, plan for this in your net sheet. NYC transfer taxes and city or state fees will impact proceeds.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Attorneys are required, they manage contract, diligence, and closing. Timelines vary by building responsiveness and buyer financing, expect eight to twelve weeks for condos, ten to fourteen weeks for co-ops. I prepare a net sheet early, update it as offers evolve, and keep your target proceeds in focus.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Teaser */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <Award className="h-16 w-16 text-gold mx-auto mb-6" />
            <h2 className="text-4xl font-serif font-bold mb-6">Proven Track Record</h2>
            <Card className="bg-gradient-to-br from-gray-50 to-white border-gold border-2">
              <CardContent className="p-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  With 289 successful rentals and a long record of closed sales, clients trust my process. Sellers highlight my pricing accuracy, photo quality, and negotiation.
                </p>
                <Link href="/about">
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold/10">
                    See Full Testimonials
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-gold/10 to-gold/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">Curious What Your Home is Worth?</h2>
            <p className="text-xl text-gray-700 mb-8">
              Request a free market analysis today and get a personalized pricing plan with next steps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="bg-gold hover:bg-gold/90 text-white"
                  onClick={() => trackEvent('contact_click', { source: 'sell_cta' })}
                >
                  Get Free Market Analysis
                </Button>
              </Link>
              <a href="https://calendly.com/mcoste" target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-gold text-gold hover:bg-gold/10"
                  onClick={() => trackEvent('calendly_click', { source: 'sell_cta' })}
                >
                  Schedule Consultation
                </Button>
              </a>
            </div>
            <div className="mt-8">
              <a 
                href="/downloads/seller_prep_checklist.pdf" 
                download 
                className="inline-flex items-center gap-2 text-gold hover:text-gold/80 font-semibold"
                onClick={() => trackEvent('pdf_download', { file: 'seller_prep_checklist', source: 'sell_page' })}
              >
                <Download className="h-5 w-5" />
                Download Free Seller Prep Checklist (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
