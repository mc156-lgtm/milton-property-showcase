import React from "react";
import { Link, useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PropertyCard from "@/components/PropertyCard";
import { 
  ArrowLeft, MapPin, TrendingUp, Home, Train, 
  School, HelpCircle, Building2, DollarSign 
} from "lucide-react";
import { getMLSMapping, hasMLSData } from "@shared/mlsMapping";

export default function NeighborhoodDetail() {
  const { slug } = useParams();
  const { data: neighborhood, isLoading } = trpc.neighborhoods.getBySlug.useQuery(slug || "");
  const { data: properties } = trpc.properties.list.useQuery({ 
    neighborhood: neighborhood?.name,
    availableOnly: false 
  });

  // MLS widget refs and state
  const [activeTab, setActiveTab] = React.useState('rebny');
  const rebnyWidgetRef = React.useRef<HTMLDivElement>(null);
  const onekeyWidgetRef = React.useRef<HTMLDivElement>(null);
  const mlsMapping = slug ? getMLSMapping(slug) : null;
  const hasMLS = slug ? hasMLSData(slug) : false;

  // Load MLS widgets
  React.useEffect(() => {
    if (!mlsMapping || !hasMLS) return;

    const loadWidget = (ref: React.RefObject<HTMLDivElement>, config: any) => {
      if (!ref.current) return;
      ref.current.innerHTML = '';
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.innerHTML = `
        document.currentScript.parentElement.innerHTML = '';
        var idxConfig = ${JSON.stringify(config)};
        (function() {
          var s = document.createElement('script');
          s.src = 'https://miltoncoste.idxbroker.com/idx/quicksearchjs.php?widgetid=results';
          s.async = true;
          document.currentScript.parentElement.appendChild(s);
        })();
      `;
      ref.current.appendChild(script);
    };

    // REBNY widget
    if (mlsMapping.rebnySubdivision && rebnyWidgetRef.current) {
      loadWidget(rebnyWidgetRef, {
        idxID: 'c000',
        savedLink: '123456',
        pt: '1',
        a_subdivision: mlsMapping.rebnySubdivision,
      });
    }

    // OneKey widget
    if (mlsMapping.onekeyNeighborhood && onekeyWidgetRef.current) {
      const onekeyParams: Record<string, string> = {
        idxID: 'c004',
        savedLink: '654321',
        pt: '1',
      };
      
      // Use correct parameter based on OneKey classification
      if (mlsMapping.onekeyParamType === 'manNyNeighborhood') {
        onekeyParams.a_manNyNeighborhood = mlsMapping.onekeyNeighborhood;
      } else if (mlsMapping.onekeyParamType === 'cityName') {
        onekeyParams.a_cityName = mlsMapping.onekeyNeighborhood;
      }
      
      loadWidget(onekeyWidgetRef, onekeyParams);
    }
  }, [mlsMapping, hasMLS]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!neighborhood) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Neighborhood Not Found</h2>
            <p className="text-muted-foreground mb-6">
              The neighborhood you're looking for doesn't exist.
            </p>
            <Link href="/neighborhoods">
              <Button>Browse All Neighborhoods</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const features = neighborhood.features ? JSON.parse(neighborhood.features) : {};
  const availableProperties = properties?.filter(p => !p.rented) || [];
  const rentedProperties = properties?.filter(p => p.rented) || [];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-background via-muted to-background py-12">
        <div className="container">
          <Link href="/neighborhoods">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              All Neighborhoods
            </Button>
          </Link>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-2">
                {neighborhood.name}
              </h1>
              <p className="text-xl text-muted-foreground flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                {neighborhood.borough}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Market Stats */}
      <section className="py-8 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {neighborhood.medianRent && (
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {neighborhood.medianRent}
                  </div>
                  <div className="text-sm text-muted-foreground">Median Rent</div>
                </CardContent>
              </Card>
            )}
            {neighborhood.medianSalePrice && (
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {neighborhood.medianSalePrice}
                  </div>
                  <div className="text-sm text-muted-foreground">Median Sale</div>
                </CardContent>
              </Card>
            )}
            {neighborhood.pricePerSqFt && (
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {neighborhood.pricePerSqFt}
                  </div>
                  <div className="text-sm text-muted-foreground">Price/Sq Ft</div>
                </CardContent>
              </Card>
            )}
            {neighborhood.yoyGrowth && (
              <Card>
                <CardContent className="p-4 text-center">
                  <div className={`text-2xl font-bold mb-1 flex items-center justify-center ${neighborhood.yoyGrowth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    <TrendingUp className="h-5 w-5 mr-1" />
                    {neighborhood.yoyGrowth}
                  </div>
                  <div className="text-sm text-muted-foreground">YoY Growth</div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview */}
              {neighborhood.description && (
                <Card>
                  <CardHeader>
                    <CardTitle>About {neighborhood.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="prose prose-sm max-w-none">
                    {neighborhood.description.split('\n\n').map((para, idx) => (
                      <p key={idx} className="mb-4 text-muted-foreground">{para}</p>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Housing Stock & Vibe */}
              {(features.housing || features.vibe) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Home className="h-5 w-5 mr-2" />
                      Housing & Character
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {features.housing && (
                      <div>
                        <h4 className="font-semibold mb-2">Housing Stock</h4>
                        <p className="text-muted-foreground">{features.housing}</p>
                      </div>
                    )}
                    {features.vibe && (
                      <div>
                        <h4 className="font-semibold mb-2">Neighborhood Vibe</h4>
                        <p className="text-muted-foreground">{features.vibe}</p>
                      </div>
                    )}
                    {features.commuteTime && (
                      <div className="p-4 bg-muted rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">Commute to Midtown</span>
                          <span className="text-lg font-bold text-primary">{features.commuteTime} min</span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Transit Information */}
              {(() => {
                const transit = neighborhood.transit ? JSON.parse(neighborhood.transit) : null;
                return transit && transit.description ? (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Train className="h-5 w-5 mr-2" />
                        Transit & Commute
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{transit.description}</p>
                    </CardContent>
                  </Card>
                ) : null;
              })()}

              {/* Transportation (Old Format - Keep for backward compatibility) */}
              {features.transitLines && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Train className="h-5 w-5 mr-2" />
                      Transportation
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {features.transitLines.subway && features.transitLines.subway.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-2">Subway Lines</h4>
                        <div className="flex flex-wrap gap-2">
                          {features.transitLines.subway.map((line: string, idx: number) => (
                            <span key={idx} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                              {line}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {features.transitLines.bus && features.transitLines.bus.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-2">Bus Lines</h4>
                        <div className="flex flex-wrap gap-2">
                          {features.transitLines.bus.map((line: string, idx: number) => (
                            <span key={idx} className="px-3 py-1 bg-muted text-foreground rounded-full text-sm">
                              {line}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {features.walkScore && (
                      <div className="p-4 bg-muted rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">Walk Score</span>
                          <span className="text-2xl font-bold text-primary">{features.walkScore}/100</span>
                        </div>
                        {features.bikeability && (
                          <p className="text-sm text-muted-foreground mt-2">{features.bikeability}</p>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Parks & Recreation */}
              {features.parks && features.parks.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Parks & Recreation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {features.parks.map((park: string, idx: number) => (
                        <li key={idx} className="flex items-center text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-2 text-primary" />
                          {park}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Quick Facts */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  {features.communityDistrict && (
                    <div>
                      <div className="font-semibold">Community District</div>
                      <div className="text-muted-foreground">{features.communityDistrict}</div>
                    </div>
                  )}
                  {features.adjacentNeighborhoods && features.adjacentNeighborhoods.length > 0 && (
                    <div>
                      <div className="font-semibold">Adjacent Neighborhoods</div>
                      <div className="text-muted-foreground">
                        {features.adjacentNeighborhoods.join(', ')}
                      </div>
                    </div>
                  )}
                  {features.subAreas && features.subAreas.length > 0 && (
                    <div>
                      <div className="font-semibold">Sub-Areas</div>
                      <div className="text-muted-foreground">
                        {features.subAreas.join(', ')}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Property Count */}
              <Card>
                <CardContent className="p-6 text-center">
                  <Building2 className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold mb-1">{properties?.length || 0}</div>
                  <div className="text-sm text-muted-foreground">Properties in {neighborhood.name}</div>
                  <div className="mt-3 text-xs text-muted-foreground">
                    {availableProperties.length} Available • {rentedProperties.length} Rented
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* MLS Listings Section */}
      {hasMLS && mlsMapping && (
        <section className="py-12">
          <div className="container">
            <h2 className="font-serif text-3xl font-bold mb-8">
              Current Listings in {neighborhood.name}
            </h2>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="mb-6">
                {mlsMapping.rebnySubdivision && (
                  <TabsTrigger value="rebny">REBNY MLS</TabsTrigger>
                )}
                {mlsMapping.onekeyNeighborhood && (
                  <TabsTrigger value="onekey">OneKey MLS</TabsTrigger>
                )}
              </TabsList>
              
              {mlsMapping.rebnySubdivision && (
                <TabsContent value="rebny">
                  <div 
                    ref={rebnyWidgetRef} 
                    style={{ display: activeTab === 'rebny' ? 'block' : 'none' }}
                  />
                </TabsContent>
              )}
              
              {mlsMapping.onekeyNeighborhood && (
                <TabsContent value="onekey">
                  <div 
                    ref={onekeyWidgetRef}
                    style={{ display: activeTab === 'onekey' ? 'block' : 'none' }}
                  />
                </TabsContent>
              )}
            </Tabs>
          </div>
        </section>
      )}

      {/* Properties Section */}
      {properties && properties.length > 0 && (
        <section className="py-12 bg-muted/30">
          <div className="container">
            <h2 className="font-serif text-3xl font-bold mb-8">
              Properties in {neighborhood.name}
            </h2>
            
            <Tabs defaultValue="available" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="available">
                  Available ({availableProperties.length})
                </TabsTrigger>
                <TabsTrigger value="rented">
                  Recently Rented ({rentedProperties.length})
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="available">
                {availableProperties.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {availableProperties.map((property) => (
                      <PropertyCard key={property.id} property={property} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Home className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">
                        No properties currently available in {neighborhood.name}
                      </p>
                      <Link href="/properties">
                        <Button className="mt-4">Browse All Properties</Button>
                      </Link>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
              
              <TabsContent value="rented">
                {rentedProperties.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rentedProperties.map((property) => (
                      <PropertyCard key={property.id} property={property} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <p className="text-muted-foreground">No rental history available</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </section>
      )}
    </div>
  );
}
