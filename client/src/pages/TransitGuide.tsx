import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Train, MapPin, Clock, TrendingUp, Home, Navigation2
} from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export default function TransitGuide() {
  useEffect(() => {
    trackEvent('page_view', {
      page_title: 'NYC Transit & Commute Guide',
      page_location: window.location.href,
      page_path: '/transit-guide'
    });
  }, []);

  const handleCTAClick = (action: string) => {
    trackEvent('cta_click', {
      source: 'transit_guide',
      action: action
    });
  };

  const topCommutes = [
    { rank: 1, neighborhood: "Financial District", borough: "Manhattan", time: "Minimal (Internal)" },
    { rank: 2, neighborhood: "West Village", borough: "Manhattan", time: "Minimal (Internal)" },
    { rank: 3, neighborhood: "Prospect Heights", borough: "Brooklyn", time: "30–35 minutes" },
    { rank: 4, neighborhood: "Brooklyn Heights", borough: "Brooklyn", time: "Short" },
    { rank: 5, neighborhood: "Cobble Hill", borough: "Brooklyn", time: "Short" },
    { rank: 6, neighborhood: "Long Island City", borough: "Queens", time: "10–15 minutes" },
    { rank: 7, neighborhood: "Sunnyside", borough: "Queens", time: "Short" },
    { rank: 8, neighborhood: "Astoria", borough: "Queens", time: "Short" },
    { rank: 9, neighborhood: "East Harlem", borough: "Manhattan", time: "Short" },
    { rank: 10, neighborhood: "Inwood", borough: "Manhattan", time: "Moderate" },
  ];

  const manhattanTransit = [
    { neighborhood: "Upper West Side", lines: "1, 2, 3, B, C", midtown: "15–25 min", fidi: "20–35 min" },
    { neighborhood: "Upper East Side", lines: "4, 5, 6, Q", midtown: "10–20 min", fidi: "20–30 min" },
    { neighborhood: "Chelsea", lines: "A, C, E, L, 1, 2, 3", midtown: "10–20 min", fidi: "15–25 min" },
    { neighborhood: "Greenwich Village", lines: "A, B, C, D, E, F, M, N, Q, R, W, 1, 6", midtown: "10–20 min", fidi: "5–15 min" },
    { neighborhood: "Tribeca", lines: "1, 2, 3, A, C, E", midtown: "15–25 min", fidi: "5–10 min" },
    { neighborhood: "Financial District", lines: "2, 3, 4, 5, A, C, J, Z, R, W", midtown: "20–30 min", fidi: "Minimal" },
    { neighborhood: "Harlem", lines: "2, 3, 4, 5, 6, A, B, C, D", midtown: "20–35 min", fidi: "30–45 min" },
    { neighborhood: "Washington Heights", lines: "A, C, 1", midtown: "35–45 min", fidi: "45–60 min" },
  ];

  const brooklynTransit = [
    { neighborhood: "Williamsburg", lines: "L, G, J, M, Z", midtown: "15–30 min", fidi: "25–40 min" },
    { neighborhood: "Brooklyn Heights", lines: "2, 3, 4, 5, A, C, R", midtown: "20–30 min", fidi: "15–20 min" },
    { neighborhood: "Park Slope", lines: "B, D, N, Q, R, 2, 3, 4, 5", midtown: "25–35 min", fidi: "20–30 min" },
    { neighborhood: "DUMBO", lines: "A, C, F", midtown: "20–30 min", fidi: "15–20 min" },
    { neighborhood: "Fort Greene", lines: "B, Q, R, 2, 3, 4, 5, D, N", midtown: "25–35 min", fidi: "25–35 min" },
    { neighborhood: "Prospect Heights", lines: "B, Q, 2, 3, 4, 5, A, C", midtown: "30–35 min", fidi: "30–40 min" },
    { neighborhood: "Carroll Gardens", lines: "F, G", midtown: "30–40 min", fidi: "25–35 min" },
    { neighborhood: "Cobble Hill", lines: "F, G, A, C, R", midtown: "25–35 min", fidi: "20–30 min" },
    { neighborhood: "Greenpoint", lines: "G", midtown: "30–45 min", fidi: "30–45 min" },
    { neighborhood: "Bedford-Stuyvesant", lines: "A, C, G, J, M, Z", midtown: "30–45 min", fidi: "35–50 min" },
  ];

  const queensTransit = [
    { neighborhood: "Astoria", lines: "N, W", midtown: "20–30 min", fidi: "30–40 min" },
    { neighborhood: "Long Island City", lines: "7, E, G, M, R, N, W", midtown: "10–20 min", fidi: "20–30 min" },
    { neighborhood: "Forest Hills", lines: "E, F, M, R (LIRR)", midtown: "30–45 min", fidi: "40–55 min" },
    { neighborhood: "Flushing", lines: "7 (LIRR)", midtown: "40–60 min", fidi: "50–70 min" },
    { neighborhood: "Jackson Heights", lines: "7, E, F, M, R", midtown: "25–40 min", fidi: "35–50 min" },
    { neighborhood: "Sunnyside", lines: "7", midtown: "15–25 min", fidi: "25–35 min" },
    { neighborhood: "Ridgewood", lines: "M, L", midtown: "35–45 min", fidi: "40–55 min" },
    { neighborhood: "Woodside", lines: "7 (LIRR)", midtown: "20–35 min", fidi: "30–45 min" },
    { neighborhood: "Elmhurst", lines: "E, M, R, 7", midtown: "30–45 min", fidi: "40–55 min" },
    { neighborhood: "Rego Park", lines: "E, F, M, R", midtown: "35–50 min", fidi: "45–60 min" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center"
        style={{
          backgroundImage: 'url(/images/hero-transit.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <div className="max-w-3xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              NYC Transit & Commute Guide
            </h1>
            <p className="text-xl mb-6">
              Transit access is a critical factor in NYC real estate valuation. Neighborhoods with superior, reliable, and multi-line transit links command significant price premiums due to commute efficiency.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/neighborhoods">
                <Button size="lg" onClick={() => handleCTAClick('explore_neighborhoods')}>
                  <MapPin className="h-5 w-5 mr-2" />
                  Explore Neighborhoods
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

      {/* Key Insights */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Key Transit Insights</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Train className="h-6 w-6 mr-2 text-primary" />
                  Car-Free Living
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-primary mb-2">55%</div>
                <p className="text-muted-foreground">
                  of NYC households don't own a car—the highest percentage in the nation, thanks to exceptional transit and walkability.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Clock className="h-6 w-6 mr-2 text-primary" />
                  Fastest Commute
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-primary mb-2">10-15 min</div>
                <p className="text-muted-foreground">
                  Long Island City to Midtown—one of the shortest commutes in NYC, making it highly desirable for professionals.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <TrendingUp className="h-6 w-6 mr-2 text-primary" />
                  Transit Premium
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-primary mb-2">+63%</div>
                <p className="text-muted-foreground">
                  Hunters Point ($1,029/sqft) vs Sunnyside ($632/sqft)—minimal commute difference, massive price premium.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Top 10 Commutes */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-4">Top 10 Easiest Commutes to Midtown</h2>
          <p className="text-muted-foreground mb-8">
            Neighborhoods ranked by transit accessibility and commute efficiency to Midtown Manhattan.
          </p>
          
          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Rank</th>
                      <th className="text-left py-3 px-4">Neighborhood</th>
                      <th className="text-left py-3 px-4">Borough</th>
                      <th className="text-left py-3 px-4">Commute Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topCommutes.map((item) => (
                      <tr key={item.rank} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                            {item.rank}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-semibold">{item.neighborhood}</td>
                        <td className="py-3 px-4 text-muted-foreground">{item.borough}</td>
                        <td className="py-3 px-4">
                          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                            {item.time}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Manhattan Transit */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-4">Manhattan Transit Details</h2>
          <p className="text-muted-foreground mb-8">
            Manhattan neighborhoods offer the shortest overall commute times, especially to Midtown and Financial District, with near-perfect walkability and high concentrations of subway lines.
          </p>
          
          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Neighborhood</th>
                      <th className="text-left py-3 px-4">Subway Lines</th>
                      <th className="text-left py-3 px-4">To Midtown</th>
                      <th className="text-left py-3 px-4">To FiDi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {manhattanTransit.map((item, index) => (
                      <tr key={index} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-semibold">{item.neighborhood}</td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{item.lines}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 rounded text-sm">
                            {item.midtown}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 rounded text-sm">
                            {item.fidi}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Brooklyn Transit */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-4">Brooklyn Transit Details</h2>
          <p className="text-muted-foreground mb-8">
            Brooklyn's value is justified by highly efficient rail commutes that rival many suburbs, with prices remaining high due to lifestyle premium and excellent bike infrastructure.
          </p>
          
          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Neighborhood</th>
                      <th className="text-left py-3 px-4">Subway Lines</th>
                      <th className="text-left py-3 px-4">To Midtown</th>
                      <th className="text-left py-3 px-4">To FiDi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {brooklynTransit.map((item, index) => (
                      <tr key={index} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-semibold">{item.neighborhood}</td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{item.lines}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 rounded text-sm">
                            {item.midtown}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 rounded text-sm">
                            {item.fidi}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Queens Transit */}
      <section className="py-12">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-4">Queens Transit Details</h2>
          <p className="text-muted-foreground mb-8">
            Queens offers significant commute value, particularly in Western and Central neighborhoods with direct subway and LIRR access to Manhattan business districts.
          </p>
          
          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Neighborhood</th>
                      <th className="text-left py-3 px-4">Subway Lines</th>
                      <th className="text-left py-3 px-4">To Midtown</th>
                      <th className="text-left py-3 px-4">To FiDi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {queensTransit.map((item, index) => (
                      <tr key={index} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-semibold">{item.neighborhood}</td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{item.lines}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 rounded text-sm">
                            {item.midtown}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 rounded text-sm">
                            {item.fidi}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Walkability */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Walkability & Car-Free Living</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Navigation2 className="h-5 w-5 mr-2 text-primary" />
                  Near-Perfect Walk Scores
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Most core Manhattan neighborhoods achieve near-perfect walkability scores:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>Greenwich Village</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>Tribeca</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>Chelsea</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>Financial District</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-primary" />
                  Location Value Premium
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  The Sunnyside/Hunters Point comparison demonstrates the premium paid for minimal commute:
                </p>
                <div className="space-y-3">
                  <div className="p-3 bg-muted rounded">
                    <div className="text-sm text-muted-foreground">Hunters Point</div>
                    <div className="text-2xl font-bold text-primary">$1,029/sqft</div>
                  </div>
                  <div className="p-3 bg-muted rounded">
                    <div className="text-sm text-muted-foreground">Sunnyside</div>
                    <div className="text-2xl font-bold">$632/sqft</div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Despite negligible transit commute difference, location premium drives 63% price gap.
                  </p>
                </div>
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
              Find Your Ideal Commute
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss your work location and lifestyle preferences to find neighborhoods with the perfect balance of commute time and value.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/neighborhoods">
                <Button size="lg" onClick={() => handleCTAClick('explore_neighborhoods_bottom')}>
                  <MapPin className="h-5 w-5 mr-2" />
                  Explore Neighborhoods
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
