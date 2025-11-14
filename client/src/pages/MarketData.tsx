import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, Building2, Home, MapPin, 
  DollarSign, BarChart3 
} from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export default function MarketData() {
  useEffect(() => {
    trackEvent('page_view', {
      page_title: 'NYC Market Data 2025',
      page_location: window.location.href,
      page_path: '/market-data'
    });
  }, []);

  const handleCTAClick = (action: string) => {
    trackEvent('cta_click', {
      source: 'market_data',
      action: action
    });
  };

  const boroughData = [
    {
      borough: "Manhattan",
      medianRent: "$4,800",
      medianSale: "N/A",
      yoyChange: "N/A",
      vacancyRate: "1.87%",
      icon: Building2,
      color: "text-blue-600"
    },
    {
      borough: "Brooklyn",
      medianRent: "$3,995",
      medianSale: "$995,000",
      yoyChange: "+21%",
      vacancyRate: "N/A",
      icon: Home,
      color: "text-green-600"
    },
    {
      borough: "Queens",
      medianRent: "N/A",
      medianSale: "N/A",
      yoyChange: "+2.7%",
      vacancyRate: "N/A",
      icon: MapPin,
      color: "text-purple-600"
    }
  ];

  const keyInsights = [
    {
      title: "Record-Breaking Brooklyn Sales",
      stat: "$995,000",
      description: "Brooklyn median sales price hit a new record high in Q1 2025, reflecting strong price appreciation across the borough.",
      trend: "up"
    },
    {
      title: "Manhattan Vacancy Crisis",
      stat: "1.87%",
      description: "Manhattan's vacancy rate in April 2025 remains critically low, giving landlords immense pricing power.",
      trend: "down"
    },
    {
      title: "Lower Manhattan Surge",
      stat: "+21% YoY",
      description: "Financial District median sale price climbed 21% year-over-year in Q1 2025, driven by location affordability and minimized commute times.",
      trend: "up"
    },
    {
      title: "Car-Free Living",
      stat: "55%",
      description: "55% of NYC households are car-free, with near-perfect walkability in Manhattan neighborhoods like Little Italy and West Village.",
      trend: "neutral"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center"
        style={{
          backgroundImage: 'url(/images/hero-market-data.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <div className="max-w-3xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              NYC Market Data 2025
            </h1>
            <p className="text-xl mb-6">
              Current market statistics, trends, and insights for Manhattan, Brooklyn, and Queens real estate markets.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/properties">
                <Button size="lg" onClick={() => handleCTAClick('view_properties')}>
                  <Building2 className="h-5 w-5 mr-2" />
                  View Properties
                </Button>
              </Link>
              <Link href="/neighborhoods">
                <Button variant="outline" size="lg" onClick={() => handleCTAClick('explore_neighborhoods')}>
                  <MapPin className="h-5 w-5 mr-2" />
                  Explore Neighborhoods
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Insights */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Key Market Insights</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {keyInsights.map((insight, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{insight.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2 mb-3">
                    <div className="text-3xl font-bold text-primary">{insight.stat}</div>
                    {insight.trend === 'up' && <TrendingUp className="h-5 w-5 text-green-600" />}
                    {insight.trend === 'down' && <TrendingUp className="h-5 w-5 text-red-600 rotate-180" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{insight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Borough Overview */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Market Data by Borough</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {boroughData.map((data, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <data.icon className={`h-6 w-6 mr-2 ${data.color}`} />
                    {data.borough}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Median Rent (April 2025)</div>
                    <div className="text-2xl font-bold">{data.medianRent}<span className="text-sm text-muted-foreground font-normal">/month</span></div>
                  </div>
                  
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Median Sale Price (Q1 2025)</div>
                    <div className="text-2xl font-bold">{data.medianSale}</div>
                  </div>
                  
                  {data.yoyChange !== "N/A" && (
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Year-over-Year Change</div>
                      <div className="text-xl font-semibold text-green-600">{data.yoyChange}</div>
                    </div>
                  )}
                  
                  {data.vacancyRate !== "N/A" && (
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Vacancy Rate</div>
                      <div className="text-xl font-semibold text-red-600">{data.vacancyRate}</div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Manhattan Neighborhoods */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-4">Manhattan Neighborhoods</h2>
          <p className="text-muted-foreground mb-8">
            Manhattan rental market median: <strong>$4,800/month</strong> (April 2025). Near-perfect walkability with 55% of households car-free.
          </p>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2">
                  <th className="text-left p-3 font-semibold">Neighborhood</th>
                  <th className="text-left p-3 font-semibold">Market Positioning</th>
                  <th className="text-left p-3 font-semibold">Transit Access</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="p-3 font-medium">Upper West Side</td>
                  <td className="p-3 text-sm text-muted-foreground">Highly established, historic housing stock; high cost of living</td>
                  <td className="p-3 text-sm text-muted-foreground">Very high walkability, excellent subway (A, B, C, D, 1, 2, 3)</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="p-3 font-medium">Upper East Side</td>
                  <td className="p-3 text-sm text-muted-foreground">Established market; known for co-ops and private schools</td>
                  <td className="p-3 text-sm text-muted-foreground">High walkability; access to 4, 5, 6, Q lines</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Chelsea</td>
                  <td className="p-3 text-sm text-muted-foreground">High-density condos and creative industry hub</td>
                  <td className="p-3 text-sm text-muted-foreground">Excellent transit and central location</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="p-3 font-medium">Greenwich Village</td>
                  <td className="p-3 text-sm text-muted-foreground">Historic, highly desirable; high price premium</td>
                  <td className="p-3 text-sm text-muted-foreground">Near-perfect walkability; excellent subway access</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Tribeca</td>
                  <td className="p-3 text-sm text-muted-foreground">Extreme luxury loft conversions; dominant cash buyers</td>
                  <td className="p-3 text-sm text-muted-foreground">Excellent access to Lower Manhattan business districts</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="p-3 font-medium">Financial District</td>
                  <td className="p-3 text-sm text-muted-foreground">High location affordability; median sale price +21% YoY (Q1 2025)</td>
                  <td className="p-3 text-sm text-muted-foreground">Highly transit-rich and near-perfect walkability</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">East Harlem</td>
                  <td className="p-3 text-sm text-muted-foreground">Easy commute to Midtown Manhattan</td>
                  <td className="p-3 text-sm text-muted-foreground">Good subway access (2, 3, 4, 5, 6 lines)</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="p-3 font-medium">Washington Heights</td>
                  <td className="p-3 text-sm text-muted-foreground">Lower average price point; strong transit links</td>
                  <td className="p-3 text-sm text-muted-foreground">Very good transit access; excellent regional connectivity</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Brooklyn Neighborhoods */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-4">Brooklyn Neighborhoods</h2>
          <p className="text-muted-foreground mb-8">
            Brooklyn median sales price: <strong>$995,000</strong> (Q1 2025 record high). Median rent: <strong>$3,995/month</strong> (April 2025).
          </p>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2">
                  <th className="text-left p-3 font-semibold">Neighborhood</th>
                  <th className="text-left p-3 font-semibold">Market Positioning</th>
                  <th className="text-left p-3 font-semibold">Transit & Commute</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="p-3 font-medium">Williamsburg</td>
                  <td className="p-3 text-sm text-muted-foreground">Prime luxury rental and condo market, high demand</td>
                  <td className="p-3 text-sm text-muted-foreground">L train access; high pricing volatility</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="p-3 font-medium">Brooklyn Heights</td>
                  <td className="p-3 text-sm text-muted-foreground">Easy commute to Midtown Manhattan</td>
                  <td className="p-3 text-sm text-muted-foreground">Excellent subway connectivity and historic architecture</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Park Slope</td>
                  <td className="p-3 text-sm text-muted-foreground">Highly sought-after, known for brownstones and family life</td>
                  <td className="p-3 text-sm text-muted-foreground">Good access to multiple subway lines and Prospect Park</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="p-3 font-medium">DUMBO</td>
                  <td className="p-3 text-sm text-muted-foreground">High-end condo conversions; extreme waterfront premium</td>
                  <td className="p-3 text-sm text-muted-foreground">Limited but direct transit access to Manhattan</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Prospect Heights</td>
                  <td className="p-3 text-sm text-muted-foreground">Highly transit-rich location</td>
                  <td className="p-3 text-sm text-muted-foreground">30–35 min to Midtown via A, N, Q, 2 lines</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="p-3 font-medium">Bedford-Stuyvesant</td>
                  <td className="p-3 text-sm text-muted-foreground">High home price appreciation (99% over 5–10 years)</td>
                  <td className="p-3 text-sm text-muted-foreground">Strong demand due to relative affordability</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Queens Neighborhoods */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-4">Queens Neighborhoods</h2>
          <p className="text-muted-foreground mb-8">
            Queens median rent increased <strong>+2.7% YoY</strong> (Q2 2025). Neighborhoods adjacent to Manhattan see significant demand.
          </p>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2">
                  <th className="text-left p-3 font-semibold">Neighborhood</th>
                  <th className="text-left p-3 font-semibold">Market Positioning</th>
                  <th className="text-left p-3 font-semibold">Transit & Commute</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="p-3 font-medium">Astoria</td>
                  <td className="p-3 text-sm text-muted-foreground">Easy commute to Midtown Manhattan</td>
                  <td className="p-3 text-sm text-muted-foreground">Excellent N/W subway access and amenities</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="p-3 font-medium">Long Island City</td>
                  <td className="p-3 text-sm text-muted-foreground">Easy commute to Midtown Manhattan</td>
                  <td className="p-3 text-sm text-muted-foreground">High-density development with minimal commute times</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Forest Hills</td>
                  <td className="p-3 text-sm text-muted-foreground">Residential focus with co-ops and private homes</td>
                  <td className="p-3 text-sm text-muted-foreground">Excellent E, F, M, R subway and LIRR access</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="p-3 font-medium">Flushing</td>
                  <td className="p-3 text-sm text-muted-foreground">Major economic and cultural center; high density</td>
                  <td className="p-3 text-sm text-muted-foreground">LIRR and 7 subway line terminus</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Sunnyside</td>
                  <td className="p-3 text-sm text-muted-foreground">Easy commute to Midtown; significantly lower price than Hunters Point</td>
                  <td className="p-3 text-sm text-muted-foreground">$632/sqft vs. $1,029/sqft (Hunters Point)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Ready to Explore NYC Real Estate?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Browse properties across Manhattan, Brooklyn, and Queens, or explore detailed neighborhood profiles.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/properties">
                <Button size="lg" onClick={() => handleCTAClick('view_properties_bottom')}>
                  <Building2 className="h-5 w-5 mr-2" />
                  Browse Properties
                </Button>
              </Link>
              <Link href="/neighborhoods">
                <Button variant="outline" size="lg" onClick={() => handleCTAClick('explore_neighborhoods_bottom')}>
                  <MapPin className="h-5 w-5 mr-2" />
                  Explore Neighborhoods
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
