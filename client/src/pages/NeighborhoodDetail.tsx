import { Link, useParams } from "wouter";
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

// Component to render MLS widget in iframe
function MLSWidgetIframe({ scriptHtml, title }: { scriptHtml: string; title: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  
  useEffect(() => {
    if (!iframeRef.current || !scriptHtml) return;
    
    const iframe = iframeRef.current;
    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
    
    if (!iframeDoc) return;
    
    // Write complete HTML document with the widget script
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body {
              margin: 0;
              padding: 0;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              background: transparent;
              overflow: hidden;
            }
            * {
              box-sizing: border-box;
            }
          </style>
        </head>
        <body>
          ${scriptHtml}
        </body>
      </html>
    `;
    
    iframeDoc.open();
    iframeDoc.write(htmlContent);
    iframeDoc.close();
    
    // Auto-resize iframe to fit content
    const resizeIframe = () => {
      try {
        const body = iframeDoc.body;
        const html = iframeDoc.documentElement;
        const height = Math.max(
          body.scrollHeight,
          body.offsetHeight,
          html.clientHeight,
          html.scrollHeight,
          html.offsetHeight
        );
        if (height > 0) {
          iframe.style.height = height + 'px';
        }
      } catch (e) {
        console.error('Error resizing iframe:', e);
      }
    };
    
    // Resize after content loads
    const resizeTimer = setInterval(resizeIframe, 1000);
    
    // Stop resizing after 30 seconds
    const stopTimer = setTimeout(() => {
      clearInterval(resizeTimer);
    }, 30000);
    
    return () => {
      clearInterval(resizeTimer);
      clearTimeout(stopTimer);
    };
  }, [scriptHtml]);
  
  return (
    <iframe
      ref={iframeRef}
      title={title}
      className="w-full border-0"
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
      style={{ pointerEvents: 'auto', minHeight: '800px', overflow: 'hidden' }}
    />
  );
}

export default function NeighborhoodDetail() {
  const { slug } = useParams();
  const { data: neighborhood, isLoading } = trpc.neighborhoods.getBySlug.useQuery(slug || "");
  const { data: properties } = trpc.properties.list.useQuery({ 
    neighborhood: neighborhood?.name,
    availableOnly: false 
  });
  
  // MLS widget setup
  const hasMLS = hasMLSWidgets(slug || "");
  const mlsScripts = hasMLS ? getMLSScripts(slug || "") : null;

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
          <CardContent className="p-12 text-center">
            <HelpCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-2">Neighborhood Not Found</h2>
            <p className="text-muted-foreground mb-6">
              The neighborhood you're looking for doesn't exist.
            </p>
            <Link href="/neighborhoods">
              <Button>View All Neighborhoods</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const availableProperties = properties?.filter(p => p.status === 'available') || [];
  const rentedProperties = (properties?.filter(p => p.status === 'rented') || [])
    .sort((a, b) => {
      // Sort by closedDate descending (most recent first), fallback to updatedAt
      const aDate = a.closedDate ? new Date(a.closedDate) : new Date(a.updatedAt);
      const bDate = b.closedDate ? new Date(b.closedDate) : new Date(b.updatedAt);
      return bDate.getTime() - aDate.getTime();
    });

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <section className="relative py-24 overflow-hidden">
        {/* Background Image */}
        {neighborhood.imageUrl && (
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${neighborhood.imageUrl})` }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
        )}
        
        {/* Fallback gradient if no image */}
        {!neighborhood.imageUrl && (
          <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background"></div>
        )}
        
        <div className="container relative z-10">
          <Link href="/neighborhoods">
            <Button 
              variant="ghost" 
              size="sm" 
              className={`mb-6 ${neighborhood.imageUrl ? 'text-white hover:text-white hover:bg-white/20' : ''}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              All Neighborhoods
            </Button>
          </Link>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className={`font-serif text-4xl md:text-5xl font-bold mb-2 ${neighborhood.imageUrl ? 'text-white' : ''}`}>
                {neighborhood.name}
              </h1>
              <p className={`text-xl flex items-center ${neighborhood.imageUrl ? 'text-white/90' : 'text-muted-foreground'}`}>
                <MapPin className="h-5 w-5 mr-2" />
                {neighborhood.borough}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MLS Listings Section - Positioned after title */}
      {hasMLS && mlsScripts && (
        <section className="py-12 bg-muted/50">
          <div className="container">
            <h2 className="font-serif text-3xl font-bold mb-8">
              Current MLS Listings in {neighborhood.name}
            </h2>
            
            <Tabs defaultValue="rebny" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
                {mlsScripts.rebnyScript && (
                  <TabsTrigger value="rebny">REBNY MLS</TabsTrigger>
                )}
                {mlsScripts.onekeyScript && (
                  <TabsTrigger value="onekey">OneKey MLS</TabsTrigger>
                )}
              </TabsList>
              
              {mlsScripts.rebnyScript && (
                <TabsContent value="rebny">
                  <MLSWidgetIframe 
                    scriptHtml={mlsScripts.rebnyScript} 
                    title={`REBNY MLS Listings for ${neighborhood.name}`}
                  />
                </TabsContent>
              )}
              
              {mlsScripts.onekeyScript && (
                <TabsContent value="onekey">
                  <MLSWidgetIframe 
                    scriptHtml={mlsScripts.onekeyScript} 
                    title={`OneKey MLS Listings for ${neighborhood.name}`}
                  />
                </TabsContent>
              )}
            </Tabs>
          </div>
        </section>
      )}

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
              {/* About Section */}
              {neighborhood.description && (
                <Card>
                  <CardHeader>
                    <CardTitle>About {neighborhood.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {neighborhood.description}
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Housing & Character */}
              {(neighborhood.housingStock || neighborhood.neighborhoodVibe) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Building2 className="h-5 w-5 mr-2" />
                      Housing & Character
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {neighborhood.housingStock && (
                      <div>
                        <h4 className="font-semibold mb-2">Housing Stock</h4>
                        <p className="text-muted-foreground">{neighborhood.housingStock}</p>
                      </div>
                    )}
                    {neighborhood.neighborhoodVibe && (
                      <div>
                        <h4 className="font-semibold mb-2">Neighborhood Vibe</h4>
                        <p className="text-muted-foreground">{neighborhood.neighborhoodVibe}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Transit & Commute */}
              {(neighborhood.transitAccess || neighborhood.commuteToMidtown) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Train className="h-5 w-5 mr-2" />
                      Transit & Commute
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {neighborhood.transitAccess && (
                      <p className="text-muted-foreground">{neighborhood.transitAccess}</p>
                    )}
                    {neighborhood.commuteToMidtown && (
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <span className="text-sm font-medium">Commute to Midtown</span>
                        <span className="text-lg font-bold text-primary">{neighborhood.commuteToMidtown}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right Column - Quick Facts */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {properties && properties.length > 0 && (
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <div className="text-3xl font-bold text-primary mb-1">
                        {properties.length}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Properties in {neighborhood.name}
                      </div>
                      <div className="text-xs text-muted-foreground mt-2">
                        {availableProperties.length} Available • {rentedProperties.length} Rented
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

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
