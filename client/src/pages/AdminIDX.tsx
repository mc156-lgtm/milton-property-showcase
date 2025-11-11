import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle2, XCircle, RefreshCw, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function AdminIDX() {
  const [searchFilters, setSearchFilters] = useState({
    city: "",
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
  });

  // Test connection query
  const testConnection = trpc.idx.testConnection.useQuery(undefined, {
    enabled: false,
  });

  // Sync mutations
  const syncFeatured = trpc.idx.syncFeatured.useMutation({
    onSuccess: (result) => {
      if (result.success) {
        toast.success(`Sync complete! Imported: ${result.imported}, Updated: ${result.updated}`);
      } else {
        toast.error(`Sync failed: ${result.errors.join(", ")}`);
      }
    },
    onError: (error) => {
      toast.error(`Sync failed: ${error.message}`);
    },
  });

  const syncBySearch = trpc.idx.syncBySearch.useMutation({
    onSuccess: (result) => {
      if (result.success) {
        toast.success(`Sync complete! Imported: ${result.imported}, Updated: ${result.updated}`);
      } else {
        toast.error(`Sync failed: ${result.errors.join(", ")}`);
      }
    },
    onError: (error) => {
      toast.error(`Sync failed: ${error.message}`);
    },
  });

  const handleTestConnection = () => {
    testConnection.refetch();
  };

  const handleSyncFeatured = () => {
    if (confirm("This will sync all featured properties from IDX Broker. Continue?")) {
      syncFeatured.mutate();
    }
  };

  const handleSyncBySearch = () => {
    if (confirm("This will sync properties matching your search criteria. Continue?")) {
      const filters: any = {};
      if (searchFilters.city) filters.city = searchFilters.city;
      if (searchFilters.minPrice) filters.minPrice = parseInt(searchFilters.minPrice);
      if (searchFilters.maxPrice) filters.maxPrice = parseInt(searchFilters.maxPrice);
      if (searchFilters.bedrooms) filters.bedrooms = parseInt(searchFilters.bedrooms);
      
      syncBySearch.mutate(filters);
    }
  };

  return (
    <div className="container max-w-4xl py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">IDX Broker Integration</h1>
        <p className="text-muted-foreground mt-2">
          Sync property listings from IDX Broker to your database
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

      {/* Sync Featured Properties */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Sync Featured Properties</CardTitle>
          <CardDescription>
            Import all featured properties from your IDX Broker account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={handleSyncFeatured}
            disabled={syncFeatured.isPending}
          >
            {syncFeatured.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Syncing...
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" />
                Sync Featured Properties
              </>
            )}
          </Button>

          {syncFeatured.data && (
            <div className="mt-4 space-y-2">
              <Alert variant={syncFeatured.data.success ? "default" : "destructive"}>
                <AlertDescription>
                  <div className="space-y-1">
                    <p><strong>Imported:</strong> {syncFeatured.data.imported}</p>
                    <p><strong>Updated:</strong> {syncFeatured.data.updated}</p>
                    <p><strong>Skipped:</strong> {syncFeatured.data.skipped}</p>
                    {syncFeatured.data.errors.length > 0 && (
                      <div className="mt-2">
                        <p className="font-semibold">Errors:</p>
                        <ul className="list-disc list-inside">
                          {syncFeatured.data.errors.map((error, i) => (
                            <li key={i} className="text-sm">{error}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </AlertDescription>
              </Alert>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Sync by Search */}
      <Card>
        <CardHeader>
          <CardTitle>Sync by Search Criteria</CardTitle>
          <CardDescription>
            Import properties matching specific criteria
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                placeholder="e.g., New York"
                value={searchFilters.city}
                onChange={(e) => setSearchFilters({ ...searchFilters, city: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="bedrooms">Bedrooms</Label>
              <Input
                id="bedrooms"
                type="number"
                placeholder="e.g., 2"
                value={searchFilters.bedrooms}
                onChange={(e) => setSearchFilters({ ...searchFilters, bedrooms: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="minPrice">Min Price</Label>
              <Input
                id="minPrice"
                type="number"
                placeholder="e.g., 2000"
                value={searchFilters.minPrice}
                onChange={(e) => setSearchFilters({ ...searchFilters, minPrice: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="maxPrice">Max Price</Label>
              <Input
                id="maxPrice"
                type="number"
                placeholder="e.g., 5000"
                value={searchFilters.maxPrice}
                onChange={(e) => setSearchFilters({ ...searchFilters, maxPrice: e.target.value })}
              />
            </div>
          </div>

          <Button
            onClick={handleSyncBySearch}
            disabled={syncBySearch.isPending}
          >
            {syncBySearch.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Syncing...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Sync by Search
              </>
            )}
          </Button>

          {syncBySearch.data && (
            <div className="mt-4">
              <Alert variant={syncBySearch.data.success ? "default" : "destructive"}>
                <AlertDescription>
                  <div className="space-y-1">
                    <p><strong>Imported:</strong> {syncBySearch.data.imported}</p>
                    <p><strong>Updated:</strong> {syncBySearch.data.updated}</p>
                    <p><strong>Skipped:</strong> {syncBySearch.data.skipped}</p>
                    {syncBySearch.data.errors.length > 0 && (
                      <div className="mt-2">
                        <p className="font-semibold">Errors:</p>
                        <ul className="list-disc list-inside">
                          {syncBySearch.data.errors.map((error, i) => (
                            <li key={i} className="text-sm">{error}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </AlertDescription>
              </Alert>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Documentation */}
      <Card className="mt-6">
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
            <h3 className="font-semibold mb-2">3. Test Connection</h3>
            <p className="text-muted-foreground">
              Click "Test Connection" above to verify your API key is working correctly.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">4. Sync Properties</h3>
            <p className="text-muted-foreground">
              Use "Sync Featured Properties" to import your featured listings, or use "Sync by Search" 
              to import properties matching specific criteria.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
