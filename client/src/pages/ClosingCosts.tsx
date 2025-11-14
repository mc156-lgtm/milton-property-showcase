import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Calculator, DollarSign, FileText, Home, 
  Building2, AlertCircle 
} from "lucide-react";
import { Link } from "wouter";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function ClosingCosts() {
  const [propertyType, setPropertyType] = useState<'condo' | 'coop'>('condo');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [downPaymentPercent, setDownPaymentPercent] = useState('20');
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    trackEvent('page_view', {
      page_title: 'Closing Costs Calculator',
      page_location: window.location.href,
      page_path: '/closing-costs'
    });
  }, []);

  const handleCalculate = () => {
    if (!purchasePrice || parseFloat(purchasePrice) <= 0) return;
    
    trackEvent('calculator_use', {
      calculator_type: 'closing_costs',
      property_type: propertyType,
      purchase_price: parseFloat(purchasePrice),
      down_payment_percent: parseFloat(downPaymentPercent)
    });
    
    setShowResults(true);
  };

  const handleCTAClick = (action: string) => {
    trackEvent('cta_click', {
      source: 'closing_costs_calculator',
      action: action
    });
  };

  const price = parseFloat(purchasePrice) || 0;
  const downPayment = price * (parseFloat(downPaymentPercent) / 100);
  const loanAmount = price - downPayment;

  // Calculate costs based on property type
  const calculateCosts = () => {
    if (propertyType === 'condo') {
      // Condo buyer costs
      const mortgageRecordingTax = loanAmount > 500000 
        ? loanAmount * 0.0225  // 2.25% for loans over $500k
        : loanAmount * 0.018;  // 1.8% for loans under $500k
      
      const mansionTax = price >= 25000000 ? price * 0.039
        : price >= 5000000 ? price * 0.0225
        : price >= 3000000 ? price * 0.015
        : price >= 2000000 ? price * 0.0125
        : price >= 1000000 ? price * 0.01
        : 0;
      
      const titleInsurance = price * 0.005; // Estimated 0.5%
      const attorneyFees = 3500; // Mid-range estimate
      const bankFees = 1500; // Estimated
      const moveInFees = price * 0.001; // Estimated
      
      return {
        mortgageRecordingTax,
        mansionTax,
        titleInsurance,
        attorneyFees,
        bankFees,
        moveInFees,
        total: mortgageRecordingTax + mansionTax + titleInsurance + attorneyFees + bankFees + moveInFees
      };
    } else {
      // Co-op buyer costs
      const attorneyFees = 3500;
      const bankFees = 1500;
      const applicationFees = 500;
      const moveInFees = price * 0.001;
      const mansionTax = price >= 25000000 ? price * 0.039
        : price >= 5000000 ? price * 0.0225
        : price >= 3000000 ? price * 0.015
        : price >= 2000000 ? price * 0.0125
        : price >= 1000000 ? price * 0.01
        : 0;
      
      return {
        attorneyFees,
        bankFees,
        applicationFees,
        moveInFees,
        mansionTax,
        total: attorneyFees + bankFees + applicationFees + moveInFees + mansionTax
      };
    }
  };

  const costs = showResults && price > 0 ? calculateCosts() : null;
  const totalPercent = costs ? (costs.total / price) * 100 : 0;

  const formatCurrency = (amount: number | undefined) => {
    if (amount === undefined) return '$0';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center"
        style={{
          backgroundImage: 'url(/images/hero-closing-costs.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <div className="max-w-3xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              NYC Closing Costs Calculator
            </h1>
            <p className="text-xl mb-6">
              Estimate your buyer closing costs for NYC condos and co-ops. Due to high local taxes and fees, NYC closing costs significantly exceed the national average.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/properties">
                <Button size="lg" onClick={() => handleCTAClick('view_properties')}>
                  <Building2 className="h-5 w-5 mr-2" />
                  View Properties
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

      {/* Calculator Section */}
      <section className="py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Calculator Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Calculator className="h-6 w-6 mr-2 text-primary" />
                  Calculate Your Closing Costs
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Property Type */}
                <div className="space-y-2">
                  <Label>Property Type</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      variant={propertyType === 'condo' ? 'default' : 'outline'}
                      onClick={() => setPropertyType('condo')}
                      className="w-full"
                    >
                      <Home className="h-4 w-4 mr-2" />
                      Condo
                    </Button>
                    <Button
                      variant={propertyType === 'coop' ? 'default' : 'outline'}
                      onClick={() => setPropertyType('coop')}
                      className="w-full"
                    >
                      <Building2 className="h-4 w-4 mr-2" />
                      Co-op
                    </Button>
                  </div>
                </div>

                {/* Purchase Price */}
                <div className="space-y-2">
                  <Label htmlFor="purchase-price">Purchase Price</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="purchase-price"
                      type="number"
                      placeholder="1,000,000"
                      value={purchasePrice}
                      onChange={(e) => setPurchasePrice(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Down Payment */}
                <div className="space-y-2">
                  <Label htmlFor="down-payment">Down Payment (%)</Label>
                  <Input
                    id="down-payment"
                    type="number"
                    min="0"
                    max="100"
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(e.target.value)}
                  />
                  <p className="text-sm text-muted-foreground">
                    Down Payment Amount: {formatCurrency(downPayment)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Loan Amount: {formatCurrency(loanAmount)}
                  </p>
                </div>

                {/* Calculate Button */}
                <Button 
                  onClick={handleCalculate} 
                  className="w-full"
                  size="lg"
                  disabled={!purchasePrice || parseFloat(purchasePrice) <= 0}
                >
                  Calculate Closing Costs
                </Button>

                {/* Info Note */}
                <div className="p-4 bg-muted rounded-lg flex gap-3">
                  <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">
                    These are estimated costs based on typical 2025 NYC rates. Actual costs may vary based on lender, building requirements, and specific transaction details.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            {showResults && costs && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">
                    Estimated Closing Costs
                  </CardTitle>
                  <p className="text-muted-foreground">
                    For a {formatCurrency(price)} {propertyType === 'condo' ? 'Condo' : 'Co-op'}
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Total Summary */}
                  <div className="p-6 bg-primary/10 rounded-lg border-2 border-primary">
                    <div className="text-sm text-muted-foreground mb-1">Total Estimated Closing Costs</div>
                    <div className="text-3xl font-bold text-primary">{formatCurrency(costs.total)}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Approximately {totalPercent.toFixed(2)}% of purchase price
                    </div>
                  </div>

                  {/* Cost Breakdown */}
                  <div className="space-y-3">
                    <div className="font-semibold text-lg">Cost Breakdown</div>
                    
                    {propertyType === 'condo' ? (
                      <>
                        {costs.mortgageRecordingTax && costs.mortgageRecordingTax > 0 && (
                          <div className="flex justify-between items-center py-2 border-b">
                            <div>
                              <div className="font-medium">Mortgage Recording Tax</div>
                              <div className="text-sm text-muted-foreground">1.8%-2.25% of loan amount</div>
                            </div>
                            <div className="font-semibold">{formatCurrency(costs.mortgageRecordingTax)}</div>
                          </div>
                        )}
                        
                        {costs.mansionTax > 0 && (
                          <div className="flex justify-between items-center py-2 border-b">
                            <div>
                              <div className="font-medium">Mansion Tax</div>
                              <div className="text-sm text-muted-foreground">1%-3.9% (progressive)</div>
                            </div>
                            <div className="font-semibold">{formatCurrency(costs.mansionTax)}</div>
                          </div>
                        )}
                        
                        <div className="flex justify-between items-center py-2 border-b">
                          <div>
                            <div className="font-medium">Title Insurance</div>
                            <div className="text-sm text-muted-foreground">Estimated</div>
                          </div>
                          <div className="font-semibold">{formatCurrency(costs.titleInsurance)}</div>
                        </div>
                        
                        <div className="flex justify-between items-center py-2 border-b">
                          <div>
                            <div className="font-medium">Attorney Fees</div>
                            <div className="text-sm text-muted-foreground">$2,000-$5,000 range</div>
                          </div>
                          <div className="font-semibold">{formatCurrency(costs.attorneyFees)}</div>
                        </div>
                        
                        <div className="flex justify-between items-center py-2 border-b">
                          <div>
                            <div className="font-medium">Bank Fees</div>
                            <div className="text-sm text-muted-foreground">Appraisal, processing, etc.</div>
                          </div>
                          <div className="font-semibold">{formatCurrency(costs.bankFees)}</div>
                        </div>
                        
                        <div className="flex justify-between items-center py-2">
                          <div>
                            <div className="font-medium">Move-in Fees</div>
                            <div className="text-sm text-muted-foreground">Building requirements</div>
                          </div>
                          <div className="font-semibold">{formatCurrency(costs.moveInFees)}</div>
                        </div>
                      </>
                    ) : (
                      <>
                        {costs.mansionTax > 0 && (
                          <div className="flex justify-between items-center py-2 border-b">
                            <div>
                              <div className="font-medium">Mansion Tax</div>
                              <div className="text-sm text-muted-foreground">1%-3.9% (progressive)</div>
                            </div>
                            <div className="font-semibold">{formatCurrency(costs.mansionTax)}</div>
                          </div>
                        )}
                        
                        <div className="flex justify-between items-center py-2 border-b">
                          <div>
                            <div className="font-medium">Attorney Fees</div>
                            <div className="text-sm text-muted-foreground">$2,000-$5,000 range</div>
                          </div>
                          <div className="font-semibold">{formatCurrency(costs.attorneyFees)}</div>
                        </div>
                        
                        <div className="flex justify-between items-center py-2 border-b">
                          <div>
                            <div className="font-medium">Bank Fees</div>
                            <div className="text-sm text-muted-foreground">Processing, underwriting</div>
                          </div>
                          <div className="font-semibold">{formatCurrency(costs.bankFees)}</div>
                        </div>
                        
                        <div className="flex justify-between items-center py-2 border-b">
                          <div>
                            <div className="font-medium">Application Fees</div>
                            <div className="text-sm text-muted-foreground">Board review, credit check</div>
                          </div>
                          <div className="font-semibold">{formatCurrency(costs.applicationFees)}</div>
                        </div>
                        
                        <div className="flex justify-between items-center py-2">
                          <div>
                            <div className="font-medium">Move-in Fees</div>
                            <div className="text-sm text-muted-foreground">Building requirements</div>
                          </div>
                          <div className="font-semibold">{formatCurrency(costs.moveInFees)}</div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Key Differences Note */}
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="font-semibold mb-2">
                      {propertyType === 'condo' ? 'Condo' : 'Co-op'} Closing Costs
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {propertyType === 'condo' 
                        ? 'Condo buyers typically pay 4%-6% of purchase price in closing costs, primarily due to Mortgage Recording Tax and potential Mansion Tax.'
                        : 'Co-op buyers benefit from lower closing costs (~2% of purchase price) due to exemption from Mortgage Recording Tax and title insurance.'}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Placeholder when no results */}
            {!showResults && (
              <Card className="flex items-center justify-center">
                <CardContent className="text-center py-16">
                  <Calculator className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Enter your purchase details and click Calculate to see estimated closing costs
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Detailed Breakdown Tables */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="font-serif text-3xl font-bold mb-8">Detailed Closing Costs Breakdown</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Condo Costs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Home className="h-5 w-5 mr-2" />
                  Condo Buyer Costs
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Estimated 4%-6% of purchase price
                </p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2 font-semibold">Fee/Tax</th>
                        <th className="text-left p-2 font-semibold">Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="p-2">Mortgage Recording Tax</td>
                        <td className="p-2 text-muted-foreground">1.8%-2.25% of loan</td>
                      </tr>
                      <tr>
                        <td className="p-2">Mansion Tax</td>
                        <td className="p-2 text-muted-foreground">1%-3.9% (if ≥$1M)</td>
                      </tr>
                      <tr>
                        <td className="p-2">Title Insurance</td>
                        <td className="p-2 text-muted-foreground">~0.5% of price</td>
                      </tr>
                      <tr>
                        <td className="p-2">Attorney Fees</td>
                        <td className="p-2 text-muted-foreground">$2,000-$5,000</td>
                      </tr>
                      <tr>
                        <td className="p-2">Bank Fees</td>
                        <td className="p-2 text-muted-foreground">$1,000-$2,000</td>
                      </tr>
                      <tr>
                        <td className="p-2">Move-in Fees</td>
                        <td className="p-2 text-muted-foreground">Varies by building</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Co-op Costs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2" />
                  Co-op Buyer Costs
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Estimated ~2% of purchase price
                </p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2 font-semibold">Fee/Tax</th>
                        <th className="text-left p-2 font-semibold">Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="p-2">Mortgage Recording Tax</td>
                        <td className="p-2 text-green-600 font-medium">EXEMPT</td>
                      </tr>
                      <tr>
                        <td className="p-2">Mansion Tax</td>
                        <td className="p-2 text-muted-foreground">1%-3.9% (if ≥$1M)</td>
                      </tr>
                      <tr>
                        <td className="p-2">Title Insurance</td>
                        <td className="p-2 text-green-600 font-medium">NOT REQUIRED</td>
                      </tr>
                      <tr>
                        <td className="p-2">Attorney Fees</td>
                        <td className="p-2 text-muted-foreground">$2,000-$5,000</td>
                      </tr>
                      <tr>
                        <td className="p-2">Bank Fees</td>
                        <td className="p-2 text-muted-foreground">$1,000-$2,000</td>
                      </tr>
                      <tr>
                        <td className="p-2">Application Fees</td>
                        <td className="p-2 text-muted-foreground">$250-$1,000</td>
                      </tr>
                      <tr>
                        <td className="p-2">Move-in Fees</td>
                        <td className="p-2 text-muted-foreground">Varies by building</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mansion Tax Table */}
          <Card>
            <CardHeader>
              <CardTitle>NYC Mansion Tax Thresholds (2025)</CardTitle>
              <p className="text-sm text-muted-foreground">
                Progressive tax paid by buyer on purchases of $1 million or more
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2">
                      <th className="text-left p-3 font-semibold">Purchase Price Range</th>
                      <th className="text-left p-3 font-semibold">Mansion Tax Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="p-3">$1,000,000 to $1,999,999</td>
                      <td className="p-3 font-semibold">1.00%</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="p-3">$2,000,000 to $2,999,999</td>
                      <td className="p-3 font-semibold">1.25%</td>
                    </tr>
                    <tr>
                      <td className="p-3">$3,000,000 to $4,999,999</td>
                      <td className="p-3 font-semibold">1.50%</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="p-3">$5,000,000 to $9,999,999</td>
                      <td className="p-3 font-semibold">2.25%</td>
                    </tr>
                    <tr>
                      <td className="p-3">$10,000,000 to $14,999,999</td>
                      <td className="p-3 font-semibold">3.25%</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="p-3">$15,000,000 to $19,999,999</td>
                      <td className="p-3 font-semibold">3.50%</td>
                    </tr>
                    <tr>
                      <td className="p-3">$20,000,000 to $24,999,999</td>
                      <td className="p-3 font-semibold">3.75%</td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="p-3">$25,000,000 or greater</td>
                      <td className="p-3 font-semibold">3.90%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Ready to Plan Your Purchase?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss your budget and find the perfect NYC property within your financial comfort zone.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/properties">
                <Button size="lg" onClick={() => handleCTAClick('view_properties_bottom')}>
                  <Building2 className="h-5 w-5 mr-2" />
                  Browse Properties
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
