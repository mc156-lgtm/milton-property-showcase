import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle2, XCircle, ExternalLink, Palette } from "lucide-react";
import { useLocation } from "wouter";

export default function AdminCanva() {
  const { user, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [connectionStatus, setConnectionStatus] = useState<{
    connected: boolean;
    tokenExpiry?: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Check URL params for success/error
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("success") === "true") {
      setSuccess("Successfully connected to Canva!");
      window.history.replaceState({}, "", "/admin/canva");
    }
    if (params.get("error") === "true") {
      setError("Failed to connect to Canva. Please try again.");
      window.history.replaceState({}, "", "/admin/canva");
    }
  }, []);

  // Check connection status
  useEffect(() => {
    if (!user) return;

    const checkStatus = async () => {
      try {
        const response = await fetch("/api/canva/status");
        if (response.ok) {
          const data = await response.json();
          setConnectionStatus(data);
        }
      } catch (err) {
        console.error("Failed to check Canva status:", err);
      } finally {
        setLoading(false);
      }
    };

    checkStatus();
  }, [user]);

  const handleConnect = async () => {
    setConnecting(true);
    setError(null);

    try {
      const response = await fetch("/api/canva/auth");
      if (!response.ok) {
        throw new Error("Failed to initiate Canva connection");
      }

      const data = await response.json();
      // Redirect to Canva authorization
      window.location.href = data.authUrl;
    } catch (err) {
      setError("Failed to connect to Canva. Please try again.");
      setConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    if (!confirm("Are you sure you want to disconnect from Canva?")) {
      return;
    }

    try {
      const response = await fetch("/api/canva/disconnect", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to disconnect");
      }

      setConnectionStatus({ connected: false });
      setSuccess("Successfully disconnected from Canva");
    } catch (err) {
      setError("Failed to disconnect from Canva");
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    setLocation("/");
    return null;
  }

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Canva Integration</h1>
        <p className="text-muted-foreground">
          Connect your Canva account to create professional marketing materials for your properties
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <XCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="mb-6 border-green-500 bg-green-50">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-600">{success}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6">
        {/* Connection Status Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Connection Status
            </CardTitle>
            <CardDescription>
              Manage your Canva account connection
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Canva Account</p>
                <p className="text-sm text-muted-foreground">
                  {connectionStatus?.connected
                    ? "Connected and ready to use"
                    : "Not connected"}
                </p>
              </div>
              <Badge
                variant={connectionStatus?.connected ? "default" : "secondary"}
                className={connectionStatus?.connected ? "bg-green-600" : ""}
              >
                {connectionStatus?.connected ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Connected
                  </>
                ) : (
                  <>
                    <XCircle className="w-3 h-3 mr-1" />
                    Not Connected
                  </>
                )}
              </Badge>
            </div>

            {connectionStatus?.connected && connectionStatus.tokenExpiry && (
              <div className="text-sm text-muted-foreground">
                Token expires: {new Date(connectionStatus.tokenExpiry).toLocaleString()}
              </div>
            )}

            <div className="flex gap-2">
              {!connectionStatus?.connected ? (
                <Button
                  onClick={handleConnect}
                  disabled={connecting}
                  className="w-full sm:w-auto"
                >
                  {connecting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Connect to Canva
                    </>
                  )}
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={handleDisconnect}
                    className="w-full sm:w-auto"
                  >
                    Disconnect
                  </Button>
                  <Button
                    onClick={() => setLocation("/admin/canva/create")}
                    className="w-full sm:w-auto"
                  >
                    <Palette className="w-4 h-4 mr-2" />
                    Create Marketing Material
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Features Card */}
        <Card>
          <CardHeader>
            <CardTitle>What You Can Do</CardTitle>
            <CardDescription>
              Powerful marketing automation with Canva
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Access Your Templates</p>
                  <p className="text-sm text-muted-foreground">
                    Use your existing Canva templates and brand kits
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Auto-Populate Property Data</p>
                  <p className="text-sm text-muted-foreground">
                    Automatically insert property photos, prices, and details into designs
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Create Multiple Formats</p>
                  <p className="text-sm text-muted-foreground">
                    Generate Instagram posts, Facebook ads, email headers, and flyers
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Edit in Canva</p>
                  <p className="text-sm text-muted-foreground">
                    Fine-tune designs in Canva's editor before exporting
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Export Ready-to-Use</p>
                  <p className="text-sm text-muted-foreground">
                    Download designs as images for social media or HTML for emails
                  </p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Instructions Card */}
        {!connectionStatus?.connected && (
          <Card>
            <CardHeader>
              <CardTitle>Getting Started</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>Click "Connect to Canva" above</li>
                <li>Sign in to your Canva account (or create one if you don't have it)</li>
                <li>Authorize this application to access your Canva account</li>
                <li>You'll be redirected back here once connected</li>
                <li>Start creating marketing materials for your properties!</li>
              </ol>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
