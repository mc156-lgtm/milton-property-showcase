import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AGENT_INFO } from "@/const";
import { Award, Users, TrendingUp, Heart, Building2, MapPin, Quote } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-about.png')" }}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <img 
                  src="/milton-headshot.jpg" 
                  alt="Milton Coste" 
                  className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-xl border-4 border-primary/20"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
                  About {AGENT_INFO.name}
                </h1>
                <p className="text-xl text-white/90 mb-8">
                  Your trusted NYC real estate partner with 25+ years of experience helping clients find their perfect home
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <h2 className="font-serif text-3xl font-bold mb-6">My Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    With over 25 years of experience in New York City real estate, I've dedicated my career to helping 
                    individuals and families find their perfect home in this incredible city. As a Licensed Real Estate 
                    Associate Broker with {AGENT_INFO.company}, I bring deep market knowledge, strong negotiation skills, 
                    and a commitment to exceptional client service.
                  </p>
                  <p>
                    Throughout my career, I've successfully helped hundreds of clients navigate the complex NYC rental 
                    market. Whether you're a first-time renter, relocating to the city, or looking to upgrade your living 
                    space, I provide personalized guidance every step of the way.
                  </p>
                  <p>
                    My expertise spans across Manhattan, Brooklyn, and Queens, with in-depth knowledge of 29 neighborhoods. 
                    I understand that finding the right home is about more than just square footage and price—it's about 
                    finding a community where you'll thrive.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              My Values
            </h2>
            <p className="text-lg text-muted-foreground">
              The principles that guide everything I do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Heart className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">Client-First Approach</h3>
                <p className="text-muted-foreground">
                  Your needs and goals are always my top priority. I listen carefully and work tirelessly to exceed your expectations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Award className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">Integrity & Honesty</h3>
                <p className="text-muted-foreground">
                  I believe in transparent communication and honest advice, even when it's not what you want to hear.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <TrendingUp className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">Market Expertise</h3>
                <p className="text-muted-foreground">
                  Deep knowledge of NYC neighborhoods, market trends, and pricing ensures you make informed decisions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">Personalized Service</h3>
                <p className="text-muted-foreground">
                  Every client is unique. I tailor my approach to match your specific needs, preferences, and timeline.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Building2 className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">Extensive Network</h3>
                <p className="text-muted-foreground">
                  Access to exclusive listings and strong relationships with landlords and property managers across NYC.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">Local Knowledge</h3>
                <p className="text-muted-foreground">
                  Insider insights into neighborhoods, schools, transportation, and lifestyle to help you choose wisely.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">25+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">29</div>
                <div className="text-sm text-muted-foreground">NYC Neighborhoods</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">Dedication</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Clients Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Real feedback from buyers, sellers, and renters I've worked with
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground italic mb-4">
                  "Milton set a plan, priced right, and we had multiple offers the first week. He kept us calm and closed on time."
                </p>
                <div className="text-sm font-semibold">— Seller, Upper West Side</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground italic mb-4">
                  "Clear, direct, and responsive. We learned more in one tour day than weeks of searching on our own."
                </p>
                <div className="text-sm font-semibold">— Buyer, Brooklyn Heights</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground italic mb-4">
                  "Our board package was flawless. The interview felt easy because we were prepared."
                </p>
                <div className="text-sm font-semibold">— Co-op Buyer, Chelsea</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground italic mb-4">
                  "Photos and video were top tier. The listing looked amazing, and the right buyers showed up."
                </p>
                <div className="text-sm font-semibold">— Seller, Williamsburg</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground italic mb-4">
                  "Negotiation was sharp. We saved money on repairs and kept our closing date."
                </p>
                <div className="text-sm font-semibold">— Buyer, Astoria</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground italic mb-4">
                  "As first time buyers, we had a lot of questions. Milton answered everything and kept the process simple."
                </p>
                <div className="text-sm font-semibold">— First-Time Buyer, Long Island City</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground italic mb-4">
                  "We moved from renting to owning in twelve weeks. The plan worked from day one."
                </p>
                <div className="text-sm font-semibold">— Renter to Buyer, Park Slope</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground italic mb-4">
                  "Weekly updates were clutch. We always knew next steps and deadlines."
                </p>
                <div className="text-sm font-semibold">— Buyer, Greenwich Village</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground italic mb-4">
                  "Milton protected our time, filtered out noise, and only showed real contenders."
                </p>
                <div className="text-sm font-semibold">— Buyer, Forest Hills</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground italic mb-4">
                  "Professional, calm, and effective. We would hire him again without hesitation."
                </p>
                <div className="text-sm font-semibold">— Seller, Harlem</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Ready to Work Together?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's find your perfect NYC home. Schedule a consultation today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={AGENT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer">
                <Button size="lg">
                  Schedule Consultation
                </Button>
              </a>
              <a href={`tel:${AGENT_INFO.phone}`}>
                <Button size="lg" variant="outline">
                  Call {AGENT_INFO.phone}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
