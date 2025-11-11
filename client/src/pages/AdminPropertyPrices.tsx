import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Download, Upload, AlertCircle, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function AdminPropertyPrices() {
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);
  
  const { data: properties, isLoading } = trpc.properties.list.useQuery({ limit: 1000 });
  const updatePricesMutation = trpc.properties.bulkUpdatePrices.useMutation();

  const exportToCSV = () => {
    if (!properties) return;

    const csv = [
      ["ID", "Address", "Current Price", "New Price (edit this column)"].join(","),
      ...properties.map(p => 
        [p.id, `"${p.address}"`, p.price, p.price].join(",")
      )
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `property-prices-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setResult(null);

    try {
      const text = await file.text();
      const lines = text.split("\n").slice(1); // Skip header
      const updates: Array<{ id: number; price: number }> = [];

      for (const line of lines) {
        if (!line.trim()) continue;
        
        const match = line.match(/^(\d+),"[^"]*",\d+,(\d+)/);
        if (match) {
          const id = parseInt(match[1]);
          const newPrice = parseInt(match[2]);
          if (id && newPrice && newPrice > 0) {
            updates.push({ id, price: newPrice });
          }
        }
      }

      if (updates.length === 0) {
        setResult({ success: false, message: "No valid price updates found in CSV" });
        return;
      }

      await updatePricesMutation.mutateAsync({ updates });
      setResult({ 
        success: true, 
        message: `Successfully updated ${updates.length} property prices!` 
      });
    } catch (error) {
      setResult({ 
        success: false, 
        message: `Error: ${error instanceof Error ? error.message : "Unknown error"}` 
      });
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <div className="mb-6">
          <Link href="/admin">
            <Button variant="outline" size="sm">← Back to Admin</Button>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Bulk Update Property Prices</CardTitle>
              <CardDescription>
                Export properties to CSV, edit prices in Excel/Google Sheets, then import back
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Export Section */}
              <div>
                <h3 className="font-semibold mb-2">Step 1: Export Current Prices</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Download a CSV file with all properties and their current prices
                </p>
                <Button 
                  onClick={exportToCSV} 
                  disabled={isLoading || !properties}
                  className="gap-2"
                >
                  <Download className="h-4 w-4" />
                  Export to CSV ({properties?.length || 0} properties)
                </Button>
              </div>

              {/* Instructions */}
              <div className="border-t pt-6">
                <h3 className="font-semibold mb-2">Step 2: Edit Prices</h3>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Open the downloaded CSV in Excel or Google Sheets</li>
                  <li>Edit the "New Price" column (4th column)</li>
                  <li>Do NOT modify the ID or Address columns</li>
                  <li>Save the file as CSV</li>
                </ul>
              </div>

              {/* Import Section */}
              <div className="border-t pt-6">
                <h3 className="font-semibold mb-2">Step 3: Import Updated Prices</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Upload the edited CSV file to update property prices
                </p>
                <div className="flex items-center gap-4">
                  <Button 
                    onClick={() => document.getElementById("csv-upload")?.click()}
                    disabled={importing}
                    className="gap-2"
                  >
                    <Upload className="h-4 w-4" />
                    {importing ? "Importing..." : "Import CSV"}
                  </Button>
                  <input
                    id="csv-upload"
                    type="file"
                    accept=".csv"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </div>
              </div>

              {/* Result Message */}
              {result && (
                <Alert variant={result.success ? "default" : "destructive"}>
                  {result.success ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <AlertCircle className="h-4 w-4" />
                  )}
                  <AlertDescription>{result.message}</AlertDescription>
                </Alert>
              )}

              {/* Current Stats */}
              {properties && (
                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-2">Current Statistics</h3>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Total Properties</div>
                      <div className="text-2xl font-bold">{properties.length}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Avg Price</div>
                      <div className="text-2xl font-bold">
                        ${Math.round(properties.reduce((sum, p) => sum + p.price, 0) / properties.length).toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Price Range</div>
                      <div className="text-2xl font-bold">
                        ${Math.min(...properties.map(p => p.price)).toLocaleString()} - ${Math.max(...properties.map(p => p.price)).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
