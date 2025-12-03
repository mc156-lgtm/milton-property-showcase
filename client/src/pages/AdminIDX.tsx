import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle2, XCircle, RefreshCw, Download, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function AdminIDX() {
  const [propertyType, setPropertyType] = useState<'all' | 'featured' | 'sold_pending'>('featured');
  const [selectedProperties, setSelectedProperties] = useState<Set<string>>(new Set());
  const [showPreview, setShowPreview] = useState(false);

  // Test connection query
  const testConnection = trpc.idx.testConnection.useQuery(undefined, {
    enabled: false,
  });

  // Fetch properties for preview
  const fetchProperties = trpc.idx.fetchProperties.useQuery(
    { type: propertyType },
    { enabled: showPreview }
  );

  // Import selected properties mutation
  const importSelected = trpc.idx.importSelected.useMutation({
    onSuccess: (result) => {
      if (result.success) {
        toast.success(`Import complete! Imported: ${result.imported}, Updated: ${result.updated}`);
        setShowPreview(false);
        setSelectedProperties(new Set());
      } else {
        toast.error(`Import failed: ${result.errors.join(", ")}`);
      }
    },
    onError: (error) => {
      toast.error(`Import failed: ${error.message}`);
    },
  });

  const handleTestConnection = () => {
    testConnection.refetch();
  };

  const handleFetchProperties = () => {
    setShowPreview(true);
    setSelectedProperties(new Set());
  };

  const handleToggleProperty = (propertyId: string) => {
    const newSelected = new Set(selectedProperties);
    if (newSelected.has(propertyId)) {
      newSelected.delete(propertyId);
    } else {
      newSelected.add(propertyId);
    }
    setSelectedProperties(newSelected);
  };

  const handleSelectAll = () => {
    if (!fetchProperties.data) return;
    const allIds = fetchProperties.data.properties
      .filter(p => !p.isDuplicate)
      .map(p => p.idxID || p.listingID || p.mlsNum);
    setSelectedProperties(new Set(allIds));
  };

  const handleDeselectAll = () => {
    setSelectedProperties(new Set());
  };

  const handleImportSelected = () => {
    if (selectedProperties.size === 0) {
      toast.error("Please select at least one property to import");
      return;
    }

    if (confirm(`Import ${selectedProperties.size} selected properties?`)) {
      importSelected.mutate({
        propertyIds: Array.from(selectedProperties),
        type: propertyType,
      });
    }
  };

  return (
    <div className="container max-w-6xl py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">IDX Broker Integration</h1>
        <p className="text-muted-foreground mt-2">
          Preview and selectively import property listings from IDX Broker
        </p>
      </div>

      {/* Connection Test */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Connection Status</CardTitle>
          <CardDescription>
            Test your IDX Broker API connection
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Button
              onClick={handleTestConnection}
              disabled={testConnection.isFetching}
              variant="outline"
            >
              {testConnection.isFetching ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Testing...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Test Connection
                </>
              )}
            </Button>

            {testConnection.data && (
              <Badge variant="default" className="flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" />
                Connected
              </Badge>
            )}

            {testConnection.error && (
              <Badge variant="destructive" className="flex items-center gap-1">
                <XCircle className="h-3 w-3" />
                Connection Failed
              </Badge>
            )}
          </div>

          {testConnection.error && (
            <Alert variant="destructive">
              <AlertDescription>
                {testConnection.error.message}
              </AlertDescription>
            </Alert>
          )}

          {testConnection.data && (
            <Alert>
              <AlertDescription>
                {testConnection.data.message}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Property Selection */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Import Properties</CardTitle>
          <CardDescription>
            Choose property type, preview listings, and select which ones to import
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Property Type Selection */}
          <div className="space-y-3">
            <Label>Property Type</Label>
            <RadioGroup value={propertyType} onValueChange={(value: any) => {
              setPropertyType(value);
              setShowPreview(false);
            }}>

              <div className="flex items-center space-x-2">
                <RadioGroupItem value="featured" id="featured" />
                <Label htmlFor="featured" className="font-normal cursor-pointer">
                  Featured Properties Only
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="sold_pending" id="sold_pending" />
                <Label htmlFor="sold_pending" className="font-normal cursor-pointer">
                  Sold & Pending Properties (Past Deals)
                </Label>
              </div>
            </RadioGroup>
            
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Note:</strong> IDX Broker API only provides access to Featured Properties and Sold/Pending Properties. 
                There is no endpoint to fetch "all active listings". To import more properties, mark them as Featured in your IDX Broker account first.
              </AlertDescription>
            </Alert>
          </div>

          {/* Fetch Button */}
          <Button
            onClick={handleFetchProperties}
            disabled={fetchProperties.isFetching}
          >
            {fetchProperties.isFetching ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Loading Properties...
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" />
                Fetch Properties
              </>
            )}
          </Button>

          {/* Property Preview Table */}
          {showPreview && fetchProperties.data && (
            <div className="space-y-4 mt-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Found {fetchProperties.data.count} properties
                  {selectedProperties.size > 0 && ` • ${selectedProperties.size} selected`}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSelectAll}
                  >
                    Select All (Non-Duplicates)
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDeselectAll}
                  >
                    Deselect All
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleImportSelected}
                    disabled={selectedProperties.size === 0 || importSelected.isPending}
                  >
                    {importSelected.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Importing...
                      </>
                    ) : (
                      <>
                        <Download className="mr-2 h-4 w-4" />
                        Import Selected ({selectedProperties.size})
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Properties Table */}
              <div className="border rounded-lg overflow-hidden">
                <div className="max-h-[600px] overflow-y-auto">
                  <table className="w-full">
                    <thead className="bg-muted sticky top-0">
                      <tr>
                        <th className="p-3 text-left w-12"></th>
                        <th className="p-3 text-left">Address</th>
                        <th className="p-3 text-left">City</th>
                        <th className="p-3 text-left">Price</th>
                        <th className="p-3 text-left">Beds/Baths</th>
                        <th className="p-3 text-left">Status</th>
                        <th className="p-3 text-left">MLS #</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fetchProperties.data.properties.map((property: any, index: number) => {
                        const propertyId = property.idxID || property.listingID || property.mlsNum;
                        const isSelected = selectedProperties.has(propertyId);
                        const isDuplicate = property.isDuplicate;

                        return (
                          <tr
                            key={propertyId || `property-${index}`}
                            className={`border-t hover:bg-muted/50 ${isDuplicate ? 'bg-yellow-50' : ''}`}
                          >
                            <td className="p-3">
                              <Checkbox
                                checked={isSelected}
                                onCheckedChange={() => handleToggleProperty(propertyId)}
                                disabled={isDuplicate}
                              />
                            </td>
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                {property.address}
                                {isDuplicate && (
                                  <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-300">
                                    <AlertTriangle className="h-3 w-3 mr-1" />
                                    Duplicate
                                  </Badge>
                                )}
                              </div>
                            </td>
                            <td className="p-3">{property.city}</td>
                            <td className="p-3">${(property.listPrice || property.currentPrice || property.price || 0).toLocaleString()}</td>
                            <td className="p-3">{property.bedrooms || 0} bd / {property.totalBaths || 0} ba</td>
                            <td className="p-3">
                              <Badge variant="outline">{property.propStatus || 'Active'}</Badge>
                            </td>
                            <td className="p-3 text-sm text-muted-foreground">{property.mlsNum}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Import Results */}
              {importSelected.data && (
                <Alert variant={importSelected.data.success ? "default" : "destructive"}>
                  <AlertDescription>
                    <div className="space-y-1">
                      <p><strong>Imported:</strong> {importSelected.data.imported}</p>
                      <p><strong>Updated:</strong> {importSelected.data.updated}</p>
                      <p><strong>Skipped:</strong> {importSelected.data.skipped}</p>
                      {importSelected.data.errors.length > 0 && (
                        <div className="mt-2">
                          <p className="font-semibold">Errors:</p>
                          <ul className="list-disc list-inside">
                            {importSelected.data.errors.map((error, i) => (
                              <li key={i} className="text-sm">{error}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}

          {showPreview && fetchProperties.error && (
            <Alert variant="destructive">
              <AlertDescription>
                {fetchProperties.error.message}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Documentation */}
      <Card>
        <CardHeader>
          <CardTitle>Setup Instructions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div>
            <h3 className="font-semibold mb-2">1. Get Your IDX Broker API Key</h3>
            <p className="text-muted-foreground">
              Log in to your IDX Broker account at{" "}
              <a 
                href="https://middleware.idxbroker.com/mgmt/access-control" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary underline"
              >
                middleware.idxbroker.com/mgmt/access-control
              </a>
              {" "}and generate a new API key.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">2. Add API Key to Secrets</h3>
            <p className="text-muted-foreground">
              Go to Settings → Secrets in the Management UI and add your IDX Broker API key as{" "}
              <code className="bg-muted px-1 py-0.5 rounded">IDX_BROKER_API_KEY</code>
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">3. Import Workflow</h3>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>Choose property type (All, Featured, or Sold/Pending)</li>
              <li>Click "Fetch Properties" to preview available listings</li>
              <li>Review the list - duplicates are highlighted in yellow</li>
              <li>Select which properties to import using checkboxes</li>
              <li>Click "Import Selected" to add them to your database</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">4. Managing Multiple MLS Sources</h3>
            <p className="text-muted-foreground">
              When importing from multiple MLS sources, the duplicate detection will prevent 
              you from accidentally importing the same property twice. Duplicates are matched 
              by address.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
