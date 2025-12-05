import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function AdminFeaturedSettings() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const { data: settings, isLoading, refetch } = trpc.settings.getFeaturedSettings.useQuery();

  const [showForRent, setShowForRent] = useState(settings?.showForRent ?? true);
  const [showForSale, setShowForSale] = useState(settings?.showForSale ?? true);
  const [showSold, setShowSold] = useState(settings?.showSold ?? false);
  const [showRented, setShowRented] = useState(settings?.showRented ?? false);

  // Update local state when settings load
  useState(() => {
    if (settings) {
      setShowForRent(settings.showForRent);
      setShowForSale(settings.showForSale);
      setShowSold(settings.showSold);
      setShowRented(settings.showRented);
    }
  });

  const saveSettings = trpc.settings.updateFeaturedSettings.useMutation({
    onSuccess: () => {
      toast.success("Featured listing settings saved");
      refetch();
    },
    onError: () => {
      toast.error("Failed to save settings");
    }
  });

  const handleSave = () => {
    saveSettings.mutate({
      showForRent,
      showForSale,
      showSold,
      showRented
    });
  };

  // Check authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
            <p className="text-muted-foreground mb-6">
              {!isAuthenticated ? "Please sign in to access this page." : "You don't have admin permissions."}
            </p>
            {!isAuthenticated ? (
              <a href={getLoginUrl()}>
                <Button size="lg">Sign In</Button>
              </a>
            ) : (
              <Link href="/">
                <Button>Go Home</Button>
              </Link>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/admin">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
            Featured Listings Settings
          </h1>
          <p className="text-muted-foreground">
            Control which types of listings appear on the featured listings page
          </p>
        </div>

        {/* Settings Card */}
        <Card>
          <CardHeader>
            <CardTitle>Display Options</CardTitle>
            <CardDescription>
              Choose which listing types to show on the featured listings page
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* For Rent */}
            <div className="flex items-center space-x-3">
              <Checkbox
                id="showForRent"
                checked={showForRent}
                onCheckedChange={(checked) => setShowForRent(checked as boolean)}
              />
              <label
                htmlFor="showForRent"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Show "For Rent" listings
              </label>
            </div>

            {/* For Sale */}
            <div className="flex items-center space-x-3">
              <Checkbox
                id="showForSale"
                checked={showForSale}
                onCheckedChange={(checked) => setShowForSale(checked as boolean)}
              />
              <label
                htmlFor="showForSale"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Show "For Sale" listings
              </label>
            </div>

            {/* Sold */}
            <div className="flex items-center space-x-3">
              <Checkbox
                id="showSold"
                checked={showSold}
                onCheckedChange={(checked) => setShowSold(checked as boolean)}
              />
              <label
                htmlFor="showSold"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Show "Sold" listings
              </label>
            </div>

            {/* Rented */}
            <div className="flex items-center space-x-3">
              <Checkbox
                id="showRented"
                checked={showRented}
                onCheckedChange={(checked) => setShowRented(checked as boolean)}
              />
              <label
                htmlFor="showRented"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Show "Rented" listings
              </label>
            </div>

            {/* Save Button */}
            <div className="pt-4">
              <Button onClick={handleSave} disabled={saveSettings.isPending}>
                <Save className="h-4 w-4 mr-2" />
                {saveSettings.isPending ? "Saving..." : "Save Settings"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="mt-6">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2">How it works</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Only featured properties matching the selected types will be displayed</li>
              <li>• Changes take effect immediately on the featured listings page</li>
              <li>• At least one option should be selected to show listings</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
