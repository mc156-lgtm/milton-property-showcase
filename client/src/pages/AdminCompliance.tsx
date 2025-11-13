import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  AlertTriangle, 
  BookOpen, 
  CheckCircle2, 
  FileText, 
  Gavel, 
  Home, 
  Search,
  Shield
} from "lucide-react";

/**
 * Admin Compliance Reference Page
 * Quick access to Fair Housing, FARE Act, NYS Regulations, and MLS GRID IDX Rules
 */
export default function AdminCompliance() {
  const [searchTerm, setSearchTerm] = useState("");

  const prohibitedWords = [
    // Race/National Origin
    "able-bodied only", "adult friendly", "adults only", "adults preferred",
    "African Americans friendly", "African Americans only", "African Americans Preferred",
    "American Indian friendly", "American Indian preferred", "American Indian, only",
    "Asian friendly", "Asian preferred",
    "Chicano", "Chinese friendly", "Chinese only", "Chinese preferred",
    "English only", "Hispanic",
    "Nationality", "no African American", "no American Indian", "no Asian", "no blind",
    "no Chinese", "no Christian", "no deaf", "no handicapped", "no Hindu", "no Jews",
    "no Mexican(s)", "no Muslim", "No Negro", "no Philippine", "no Polish", "no programs",
    "no Puerto Rican", "no white",
    "non Asian", "non Catholic", "non drinker(s)",
    "Philippine only", "Philippine preferred", "Philippine friendly",
    "Polish only", "Polish preferred", "Puerto Rican",
    "Puerto Rican friendly", "Puerto Rican only", "Puerto Rican preferred",
    "white friendly", "white only", "white preferred",
    
    // Religion
    "Buddhist", "Catholic friendly", "Catholic preferred", "Catholic, only",
    "Christian friendly", "Christian only", "Christian preferred",
    "FEPS", "Hindu only", "Hindu friendly", "Hindu preferred",
    "Islamic", "Jewish", "no Catholic", "no Christian", "no Hindu", "no Jews", "no Muslim",
    "Muslim friendly", "Muslim only", "Muslim preferred",
    
    // Sexual Orientation/Gender Identity
    "gay friendly", "gay(s)", "heterosexual", "Homosexual",
    "lesbian", "lesbian(s)", "LGBTQ", "LINC", "Queer",
    
    // Disability
    "AIDS friendly", "AIDS, no", "blind friendly",
    "cash assistance", "disabled", "disability",
    "no blind", "no crippled", "no deaf", "no handicapped", "no HASA",
    "not suitable for disabled",
    "retarded", "Social Security Insurance", "Transgender",
    
    // Familial Status
    "no children", "one child only", "singles only", "singles preferred",
    
    // Marital Status
    "low income", "married couples", "married only", "married preferred",
    "non married",
    
    // Source of Income
    "no migrant workers", "no Section 8", "no singles",
    "non alcoholics", "non alcoholics preferred",
    "seasonal workers",
    
    // Age
    "citizens only", "single friendly"
  ];

  const contextDependentWords = [
    "good school",
    "near synagogue",
    "near church",
    "near temple",
    "safe neighborhood"
  ];

  const filteredProhibitedWords = searchTerm
    ? prohibitedWords.filter(word => 
        word.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : prohibitedWords;

  const filteredContextWords = searchTerm
    ? contextDependentWords.filter(word => 
        word.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : contextDependentWords;

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex items-center gap-3">
        <Shield className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Compliance Reference</h1>
          <p className="text-muted-foreground">
            Quick access to Fair Housing, FARE Act, NYS Regulations, and MLS GRID IDX Rules
          </p>
        </div>
      </div>

      <Tabs defaultValue="fair-housing" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="fair-housing">
            <Home className="h-4 w-4 mr-2" />
            Fair Housing
          </TabsTrigger>
          <TabsTrigger value="fare-act">
            <Gavel className="h-4 w-4 mr-2" />
            FARE Act
          </TabsTrigger>
          <TabsTrigger value="advertising">
            <FileText className="h-4 w-4 mr-2" />
            Advertising
          </TabsTrigger>
          <TabsTrigger value="idx-rules">
            <BookOpen className="h-4 w-4 mr-2" />
            MLS IDX
          </TabsTrigger>
          <TabsTrigger value="quick-ref">
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Quick Ref
          </TabsTrigger>
        </TabsList>

        {/* Fair Housing Tab */}
        <TabsContent value="fair-housing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Fair Housing Advertising Rules</CardTitle>
              <CardDescription>
                "Describe the Property – Not the Person's Characteristics"
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Federal, State and local Fair Housing Laws prohibit discrimination based on: Race, Creed, Color, National Origin, Sexual Orientation, Gender Identity, Military Status, Sex, Age, Disability, Marital Status, Lawful Source of Income, and Familial Status.
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search prohibited words..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    Prohibited Words ({filteredProhibitedWords.length})
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    These words are PROHIBITED in most instances:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {filteredProhibitedWords.slice(0, 50).map((word, index) => (
                      <Badge key={index} variant="destructive" className="text-xs">
                        {word}
                      </Badge>
                    ))}
                    {filteredProhibitedWords.length > 50 && (
                      <Badge variant="outline" className="text-xs">
                        +{filteredProhibitedWords.length - 50} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    Context-Dependent Words ({filteredContextWords.length})
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    These words MAY be a violation depending on context:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {filteredContextWords.map((word, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {word}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <Alert>
                <CheckCircle2 className="h-4 w-4" />
                <AlertDescription>
                  <strong>Best Practice:</strong> Describe property features (hardwood floors, updated kitchen, near transit) rather than ideal tenant characteristics.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FARE Act Tab */}
        <TabsContent value="fare-act" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>FARE Act (Effective June 11, 2025)</CardTitle>
              <CardDescription>
                Fairness in Apartment Rental Expenses Act
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Gavel className="h-4 w-4" />
                <AlertDescription>
                  <strong>Key Rule:</strong> Landlords (or their agents) CANNOT charge tenants any fees for rental apartments. Landlords must pay all broker fees.
                </AlertDescription>
              </Alert>

              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Rental Listings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div>
                      <p className="font-semibold">Standard Active:</p>
                      <p className="text-muted-foreground">Landlord offers compensation to tenant's broker (eligible for IDX syndication)</p>
                    </div>
                    <div>
                      <p className="font-semibold">Internet Entire:</p>
                      <p className="text-muted-foreground">Landlord does NOT offer compensation (non-syndicated)</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Dual Agency</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div>
                      <p className="font-semibold">Publishing Listing:</p>
                      <p className="text-muted-foreground">If you publish listing as dual agent, CANNOT collect fee from tenant</p>
                    </div>
                    <div>
                      <p className="font-semibold">Best Practice:</p>
                      <p className="text-muted-foreground">Use designated agents (landlord agent + tenant agent)</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Fee Disclosure</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Provide itemized written disclosure BEFORE lease signing</li>
                      <li>Tenant must sign disclosure</li>
                      <li>Keep signed disclosure for 3 years</li>
                      <li>Give copy to tenant</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Prohibitions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Cannot condition rental on tenant hiring specific broker</li>
                      <li>Tenants cannot "opt out" of FARE Act protections</li>
                      <li>No commission splitting if landlord not compensating listing broker</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Advertising Tab */}
        <TabsContent value="advertising" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>NYS Advertising Regulations (19 NYCRR § 175.25)</CardTitle>
              <CardDescription>
                License disclosure and advertising requirements
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Required in All Ads</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Broker/brokerage name</li>
                      <li>Full address OR telephone number</li>
                      <li>Correct license type (not "sales associate")</li>
                      <li>If team: must include "team" designation</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Website Requirements</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Every page must include required information</li>
                      <li>Homepage must link to broker/brokerage website</li>
                      <li>Identify listing broker on each property page</li>
                      <li>Link to Fair Housing Notice</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Team Names</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div>
                      <p className="font-semibold">Option 1:</p>
                      <p className="text-muted-foreground">Include full licensed name of all team members</p>
                    </div>
                    <div>
                      <p className="font-semibold">Option 2:</p>
                      <p className="text-muted-foreground">Team name + "at/of [brokerage name]"</p>
                    </div>
                    <p className="text-destructive font-semibold">Must use term "team"</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Prohibited</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Using "sales associate" or "licensed sales agent"</li>
                      <li>Advertising without owner authorization</li>
                      <li>Misleading area names</li>
                      <li>Guaranteeing future profits</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* MLS IDX Rules Tab */}
        <TabsContent value="idx-rules" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>MLS GRID IDX Rules (Updated October 29, 2025)</CardTitle>
              <CardDescription>
                Rules for displaying MLS listings on websites
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <BookOpen className="h-4 w-4" />
                <AlertDescription>
                  <strong>Data Refresh:</strong> Refresh all MLS GRID Data downloads at least every 12 hours to include new data and exclude removed data.
                </AlertDescription>
              </Alert>

              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Required Disclosures</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Identify listing brokerage name, number, and status</li>
                      <li>Display MLS GRID source identification on first page</li>
                      <li>Include consumer disclaimer about IDX data usage</li>
                      <li>Show brokerage firm in readily visible color/typeface</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Control & Branding</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Website must be under actual and apparent control</li>
                      <li>Member Participant branding equal or more prominent</li>
                      <li>Domain name distinguishes from nonparticipating firms</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Prohibitions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>No unauthorized advertising or spam using listings</li>
                      <li>No sharing MLS GRID Data with unauthorized parties</li>
                      <li>No modification of MLS GRID Data (except augmentation)</li>
                      <li>No display of confidential fields</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Third-Party Features</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p className="text-muted-foreground">
                      At seller's request, must disable or discontinue:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Third-party comments or reviews</li>
                      <li>Automated value estimates (AVMs)</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Quick Reference Tab */}
        <TabsContent value="quick-ref" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Rental Listing Checklist</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Landlord pays all broker fees (FARE Act)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Disclose tenant fees on listing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Get written authorization from owner</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Use Standard Active if landlord compensates broker</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Provide itemized fee disclosure before lease signing</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Property Description Checklist</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Describe property features, not ideal tenant</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Avoid all prohibited words from Fair Housing list</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Never mention protected characteristics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Use context-dependent words with extreme caution</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Include broker/brokerage name in all ads</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">IDX Display Checklist</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Refresh MLS data every 12 hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Identify listing brokerage on all displays</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Display MLS GRID source on first page</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Include consumer disclaimer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Honor seller opt-outs for comments/AVMs</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Agency Disclosure</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Use NY State Agency Disclosure Form</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Provide at first substantive contact</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Clarify relationship: seller agent, buyer agent, dual agent, or designated agents</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Obtain written consent for dual agency</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Disclaimer:</strong> This reference is for informational purposes only and does not constitute legal advice. Consult qualified legal counsel for specific situations. Regulations subject to change - always verify current requirements with NYS Department of State.
            </AlertDescription>
          </Alert>
        </TabsContent>
      </Tabs>
    </div>
  );
}
