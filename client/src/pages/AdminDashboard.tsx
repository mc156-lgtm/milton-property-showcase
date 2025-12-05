import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  FileText, 
  Home,
  Building2,
  Newspaper,
  Star,
  Paintbrush,
  Shield,
  BarChart3,
  Loader2,
  Menu,
  Share2,
  FileEdit
} from "lucide-react";
import { getLoginUrl } from "@/const";

// Import existing admin pages
import AdminProperties from "./AdminProperties";
import AdminBlog from "./AdminBlog";
import AdminIDX from "./AdminIDX";
import AdminCanva from "./AdminCanva";
import AdminCompliance from "./AdminCompliance";

import AdminAIContent from "./AdminAIContent";
import AdminSocialMedia from "@/components/admin/AdminSocialMedia";
import AdminPagesEditor from "@/components/admin/AdminPagesEditor";
import AdminMenuManager from "@/components/admin/AdminMenuManager";

export default function AdminDashboard() {
  const { user, loading, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  // Check authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
            <p className="text-muted-foreground mb-6">
              {!isAuthenticated ? "Please sign in to access the admin dashboard." : "You don't have admin permissions."}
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
      <div className="container py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
                Admin Dashboard
              </h1>
              <p className="text-muted-foreground">
                Manage your website content, properties, and settings
              </p>
            </div>
            <Link href="/">
              <Button variant="outline">
                <Home className="h-4 w-4 mr-2" />
                View Site
              </Button>
            </Link>
          </div>
        </div>

        {/* Tabbed Interface */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-4 md:grid-cols-11 gap-2 h-auto p-2 bg-background">
            <TabsTrigger value="overview" className="flex flex-col items-center gap-1 py-3">
              <Home className="h-4 w-4" />
              <span className="text-xs">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="properties" className="flex flex-col items-center gap-1 py-3">
              <Building2 className="h-4 w-4" />
              <span className="text-xs">Properties</span>
            </TabsTrigger>
            <TabsTrigger value="featured" className="flex flex-col items-center gap-1 py-3">
              <Star className="h-4 w-4" />
              <span className="text-xs">Featured</span>
            </TabsTrigger>
            <TabsTrigger value="idx" className="flex flex-col items-center gap-1 py-3">
              <BarChart3 className="h-4 w-4" />
              <span className="text-xs">IDX</span>
            </TabsTrigger>
            <TabsTrigger value="blog" className="flex flex-col items-center gap-1 py-3">
              <Newspaper className="h-4 w-4" />
              <span className="text-xs">Blog</span>
            </TabsTrigger>
            <TabsTrigger value="content" className="flex flex-col items-center gap-1 py-3">
              <FileText className="h-4 w-4" />
              <span className="text-xs">AI Content</span>
            </TabsTrigger>
            <TabsTrigger value="design" className="flex flex-col items-center gap-1 py-3">
              <Paintbrush className="h-4 w-4" />
              <span className="text-xs">Design</span>
            </TabsTrigger>
            <TabsTrigger value="compliance" className="flex flex-col items-center gap-1 py-3">
              <Shield className="h-4 w-4" />
              <span className="text-xs">Compliance</span>
            </TabsTrigger>
            <TabsTrigger value="pages" className="flex flex-col items-center gap-1 py-3">
              <FileEdit className="h-4 w-4" />
              <span className="text-xs">Pages</span>
            </TabsTrigger>
            <TabsTrigger value="menu" className="flex flex-col items-center gap-1 py-3">
              <Menu className="h-4 w-4" />
              <span className="text-xs">Menu</span>
            </TabsTrigger>
            <TabsTrigger value="social" className="flex flex-col items-center gap-1 py-3">
              <Share2 className="h-4 w-4" />
              <span className="text-xs">Social</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Property Management */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">Properties</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Manage property listings, sync with IDX Broker, and control featured properties
                  </p>
                  <div className="space-y-2">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab("properties")}
                    >
                      <Building2 className="h-4 w-4 mr-2" />
                      Manage Properties
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab("idx")}
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      IDX Integration
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab("featured")}
                    >
                      <Star className="h-4 w-4 mr-2" />
                      Featured Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Content Management */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">Content</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Create and manage blog posts, generate AI content, and update pages
                  </p>
                  <div className="space-y-2">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab("blog")}
                    >
                      <Newspaper className="h-4 w-4 mr-2" />
                      Blog Posts
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab("content")}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      AI Content Generator
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Design & Compliance */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Paintbrush className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">Design & Legal</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Create graphics with Canva and manage compliance documents
                  </p>
                  <div className="space-y-2">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab("design")}
                    >
                      <Paintbrush className="h-4 w-4 mr-2" />
                      Canva Design
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab("compliance")}
                    >
                      <Shield className="h-4 w-4 mr-2" />
                      Compliance Docs
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Properties Tab */}
          <TabsContent value="properties">
            <AdminProperties />
          </TabsContent>

          {/* Featured Settings Tab */}
          <TabsContent value="featured">
            <Card>
              <CardContent className="p-8 text-center">
                <Star className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Featured settings page coming soon</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* IDX Tab */}
          <TabsContent value="idx">
            <AdminIDX />
          </TabsContent>

          {/* Blog Tab */}
          <TabsContent value="blog">
            <AdminBlog />
          </TabsContent>

          {/* AI Content Tab */}
          <TabsContent value="content">
            <AdminAIContent />
          </TabsContent>

          {/* Design Tab */}
          <TabsContent value="design">
            <AdminCanva />
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance">
            <AdminCompliance />
          </TabsContent>

          {/* Pages Editor Tab */}
          <TabsContent value="pages">
            <AdminPagesEditor />
          </TabsContent>

          {/* Menu Management Tab */}
          <TabsContent value="menu">
            <AdminMenuManager />
          </TabsContent>

          {/* Social Media Tab */}
          <TabsContent value="social">
            <AdminSocialMedia />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
