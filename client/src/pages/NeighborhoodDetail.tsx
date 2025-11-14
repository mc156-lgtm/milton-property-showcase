import { useParams, Link } from "wouter";
import { useEffect, useRef } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PropertyCard from "@/components/PropertyCard";
import { 
  ArrowLeft, MapPin, TrendingUp, Home, Train, 
  School, HelpCircle, Building2, DollarSign 
} from "lucide-react";
import { hasMLSWidgets, getMLSScripts } from "../../../shared/mlsScripts";

export default function NeighborhoodDetail() {
  const { slug } = useParams();
  const { data: neighborhood, isLoading } = trpc.neighborhoods.getBySlug.useQuery(slug || "");
  const { data: properties } = trpc.properties.list.useQuery({ 
    neighborhood: neighborhood?.name,
    availableOnly: false 
  });
  
  // MLS widget refs - MUST be declared before any conditional returns
  const rebnyWidgetRef = useRef<HTMLDivElement>(null);
  const onekeyWidgetRef = useRef<HTMLDivElement>(null);
  
  // MLS widget setup - compute before conditional returns
  const hasMLS = hasMLSWidgets(slug || "");
  const mlsScripts = hasMLS ? getMLSScripts(slug || "") : null;
  
  // Load MLS widgets by appending scripts to document.body
  useEffect(() => {
    if (!hasMLS || !mlsScripts) return;
    
    const scripts: HTMLScriptElement[] = [];
    
    // Helper to create script element from HTML string
    const createScriptFromHTML = (scriptHtml: string, idSuffix: string): HTMLScriptElement | null => {
      const container = document.createElement('div');
      container.innerHTML = scriptHtml;
      
      const scriptEl = container.querySelector('script');
      if (!scriptEl) return null;
      
      const newScript = document.createElement('script');
      Array.from(scriptEl.attributes).forEach(attr => {
        // Modify ID to make it unique for this neighborhood
        if (attr.name === 'id') {
          newScript.setAttribute('id', `${attr.value}-${slug}-${idSuffix}`);
        } else {
          newScript.setAttribute(attr.name, attr.value);
        }
      });
      if (scriptEl.textContent) {
        newScript.textContent = scriptEl.textContent;
      }
      
      return newScript;
    };
    
    // Function to move IDX widgets into our containers
    const moveWidgetsToContainers = () => {
      // IDX widgets create divs with specific classes/patterns
      // Look for newly added divs at the end of body that contain MLS listings
      const allDivs = Array.from(document.body.children);
      
      // Find divs that look like IDX widgets (contain "MLS #" or "Showing" text)
      const widgetDivs = allDivs.filter(el => {
        if (el.tagName !== 'DIV') return false;
        const text = el.textContent || '';
        return text.includes('MLS #') || text.includes('Showing') || text.includes('listings');
      });
      
      // Move first widget to REBNY container, second to OneKey container
      // Check if widget is not already in the container to avoid hierarchy errors
      if (widgetDivs.length > 0 && rebnyWidgetRef.current && !rebnyWidgetRef.current.contains(widgetDivs[0])) {
        try {
          rebnyWidgetRef.current.appendChild(widgetDivs[0]);
        } catch (e) {
          console.error('Error moving REBNY widget:', e);
        }
      }
      if (widgetDivs.length > 1 && onekeyWidgetRef.current && !onekeyWidgetRef.current.contains(widgetDivs[1])) {
        try {
          onekeyWidgetRef.current.appendChild(widgetDivs[1]);
        } catch (e) {
          console.error('Error moving OneKey widget:', e);
        }
      }
    };
    
    // Create and append REBNY script to body
    if (mlsScripts.rebnyScript) {
      const rebnyScript = createScriptFromHTML(mlsScripts.rebnyScript, 'rebny');
      if (rebnyScript) {
        document.body.appendChild(rebnyScript);
        scripts.push(rebnyScript);
      }
    }
    
    // Create and append OneKey script to body
    if (mlsScripts.onekeyScript) {
      const onekeyScript = createScriptFromHTML(mlsScripts.onekeyScript, 'onekey');
      if (onekeyScript) {
        document.body.appendChild(onekeyScript);
        scripts.push(onekeyScript);
      }
    }
    
    // Set up interval to check for and move widgets after they load
    const checkInterval = setInterval(moveWidgetsToContainers, 1000);
    
    // Also try after a delay to catch widgets that load quickly
    setTimeout(moveWidgetsToContainers, 2000);
    setTimeout(moveWidgetsToContainers, 5000);
    
    // Cleanup: remove scripts and interval when component unmounts or slug changes
    return () => {
      clearInterval(checkInterval);
      scripts.forEach(script => {
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
      });
    };
  }, [hasMLS, mlsScripts, slug]);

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
      {hasMLS && mlsScripts && (
        <section className="py-12">
          <div className="container">
            <h2 className="font-serif text-3xl font-bold mb-8">
              Current MLS Listings in {neighborhood.name}
            </h2>
            
            <Tabs defaultValue="rebny" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                {mlsScripts?.rebnyScript && (
                  <TabsTrigger value="rebny">REBNY MLS</TabsTrigger>
                )}
                {mlsScripts?.onekeyScript && (
                  <TabsTrigger value="onekey">OneKey MLS</TabsTrigger>
                )}
              </TabsList>
              
              {mlsScripts?.rebnyScript && (
                <TabsContent value="rebny" className="mt-6">
                  <div ref={rebnyWidgetRef} className="min-h-[400px]" />
                </TabsContent>
              )}
              
              {mlsScripts?.onekeyScript && (
                <TabsContent value="onekey" className="mt-6">
                  <div ref={onekeyWidgetRef} className="min-h-[400px]" />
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
