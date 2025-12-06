import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Home, TrendingUp, Users, FileText, Palette, Shield, RefreshCw, Menu, FileEdit, Share2 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { getLoginUrl } from "@/const";

export default function Admin() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const { data: stats } = trpc.properties.stats.useQuery();
  const { data: properties } = trpc.properties.list.useQuery({ availableOnly: false });

  // Check authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Admin Access Required</h2>
            <p className="text-muted-foreground mb-6">
              Please sign in to access the admin dashboard.
            </p>
            <a href={getLoginUrl()}>
              <Button size="lg">Sign In</Button>
            </a>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
            <p className="text-muted-foreground mb-6">
              You don't have permission to access the admin dashboard.
            </p>
            <Link href="/">
              <Button>Go Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back, {user.name}! Manage your property listings and content.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Properties
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats?.total || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Active listings
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Featured
              </CardTitle>
              <Home className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{properties?.filter(p => p.featured === 1).length || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Highlighted properties
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Rented
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats?.rented || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Successful rentals
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Available
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {stats ? stats.total - stats.rented : 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Ready to rent
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/properties')}>
            <CardContent className="p-6">
              <Building2 className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-serif text-xl font-bold mb-2">Manage Properties</h3>
              <p className="text-muted-foreground text-sm">
                Add, edit, or remove property listings
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/ai-content')}>
            <CardContent className="p-6">
              <TrendingUp className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-serif text-xl font-bold mb-2">AI Content Generator</h3>
              <p className="text-muted-foreground text-sm">
                Generate property descriptions and marketing content
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/blog')}>
            <CardContent className="p-6">
              <FileText className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-serif text-xl font-bold mb-2">Blog Management</h3>
              <p className="text-muted-foreground text-sm">
                Create and manage blog posts for SEO
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/canva')}>
            <CardContent className="p-6">
              <Palette className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-serif text-xl font-bold mb-2">Canva Integration</h3>
              <p className="text-muted-foreground text-sm">
                Create marketing materials with Canva
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/compliance')}>
            <CardContent className="p-6">
              <Shield className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-serif text-xl font-bold mb-2">Compliance Reference</h3>
              <p className="text-muted-foreground text-sm">
                Fair Housing, FARE Act, NYS Regulations, MLS IDX Rules
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/idx')}>
            <CardContent className="p-6">
              <RefreshCw className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-serif text-xl font-bold mb-2">IDX Broker Sync</h3>
              <p className="text-muted-foreground text-sm">
                Import live listings from IDX Broker
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/menu')}>
            <CardContent className="p-6">
              <Menu className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-serif text-xl font-bold mb-2">Menu Builder</h3>
              <p className="text-muted-foreground text-sm">
                Manage navigation menu items
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/pages')}>
            <CardContent className="p-6">
              <FileEdit className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-serif text-xl font-bold mb-2">Pages Editor</h3>
              <p className="text-muted-foreground text-sm">
                Create and manage custom pages
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/social')}>
            <CardContent className="p-6">
              <Share2 className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-serif text-xl font-bold mb-2">Social Media</h3>
              <p className="text-muted-foreground text-sm">
                Manage social media links
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Properties */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Properties</CardTitle>
          </CardHeader>
          <CardContent>
            {properties && properties.length > 0 ? (
              <div className="space-y-4">
                {properties.slice(0, 10).map((property) => (
                  <div key={property.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-semibold">{property.address}</div>
                      <div className="text-sm text-muted-foreground">
                        {property.neighborhood && `${property.neighborhood}, `}
                        {property.borough}
                      </div>
                    </div>
                    <div className="text-right mr-4">
                      <div className="font-bold text-primary">
                        ${property.price.toLocaleString()}/mo
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {property.bedrooms} bed • {property.bathrooms} bath
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {property.featured === 1 && (
                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                          Featured
                        </span>
                      )}
                      {property.rented === 1 && (
                        <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                          Rented
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No properties found
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
