import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, Upload, Eye } from "lucide-react";
import { toast } from "sonner";
import { Link } from "wouter";

const EDITABLE_PAGES = [
  { value: "about", label: "About", path: "/about" },
  { value: "buy", label: "Buy", path: "/buy" },
  { value: "sell", label: "Sell", path: "/sell" },
  { value: "rent", label: "Rent", path: "/rent" },
  { value: "fare-act", label: "FARE Act", path: "/fare-act" },
  { value: "fair-housing", label: "Fair Housing", path: "/fair-housing" },
  { value: "coop-vs-condo", label: "Co-op vs Condo", path: "/coop-vs-condo" },
  { value: "closing-costs", label: "Closing Costs", path: "/closing-costs" },
  { value: "rental-requirements", label: "Rental Requirements", path: "/rental-requirements" },
  { value: "transit-guide", label: "Transit Guide", path: "/transit-guide" },
  { value: "mortgage-lenders", label: "Mortgage Lenders", path: "/mortgage-lenders" },
  { value: "ada-disclosure", label: "ADA Disclosure", path: "/ada-disclosure" },
];

export default function AdminPagesEditor() {
  const [selectedPage, setSelectedPage] = useState("about");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [content, setContent] = useState("");
  const [headerImage, setHeaderImage] = useState("");

  const { data: pageData, isLoading } = trpc.pages.getPage.useQuery(selectedPage);
  
  const updatePage = trpc.pages.updatePage.useMutation({
    onSuccess: () => {
      toast.success("Page updated successfully");
    },
    onError: () => {
      toast.error("Failed to update page");
    }
  });

  // Load page data when selected
  useState(() => {
    if (pageData) {
      setTitle(pageData.title || "");
      setSubtitle(pageData.subtitle || "");
      setContent(pageData.content || "");
      setHeaderImage(pageData.headerImage || "");
    }
  });

  const handleSave = () => {
    updatePage.mutate({
      pageKey: selectedPage,
      title,
      subtitle,
      content,
      headerImage
    });
  };

  const currentPage = EDITABLE_PAGES.find(p => p.value === selectedPage);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Pages Editor</CardTitle>
          <CardDescription>
            Edit content, headers, and images for your info pages
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Page Selector */}
          <div className="space-y-2">
            <Label>Select Page</Label>
            <div className="flex gap-2">
              <Select value={selectedPage} onValueChange={setSelectedPage}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {EDITABLE_PAGES.map(page => (
                    <SelectItem key={page.value} value={page.value}>
                      {page.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {currentPage && (
                <Link href={currentPage.path} target="_blank">
                  <Button variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                </Link>
              )}
            </div>
          </div>

          {/* Page Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Page Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter page title"
            />
          </div>

          {/* Page Subtitle */}
          <div className="space-y-2">
            <Label htmlFor="subtitle">Subtitle (Optional)</Label>
            <Input
              id="subtitle"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Enter page subtitle"
            />
          </div>

          {/* Header Image */}
          <div className="space-y-2">
            <Label htmlFor="headerImage">Header Image URL</Label>
            <div className="flex gap-2">
              <Input
                id="headerImage"
                value={headerImage}
                onChange={(e) => setHeaderImage(e.target.value)}
                placeholder="/images/header.jpg"
              />
              <Button variant="outline" size="icon">
                <Upload className="h-4 w-4" />
              </Button>
            </div>
            {headerImage && (
              <div className="mt-2">
                <img 
                  src={headerImage} 
                  alt="Header preview" 
                  className="w-full h-32 object-cover rounded-md"
                />
              </div>
            )}
          </div>

          {/* Page Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Page Content (Markdown supported)</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter page content..."
              rows={15}
              className="font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Supports Markdown formatting: **bold**, *italic*, # headings, - lists, etc.
            </p>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-2">
            <Button onClick={handleSave} disabled={updatePage.isPending}>
              <Save className="h-4 w-4 mr-2" />
              {updatePage.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Help Card */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-2">Markdown Quick Reference</h3>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>• **bold text** for bold</p>
            <p>• *italic text* for italic</p>
            <p>• # Heading 1, ## Heading 2, ### Heading 3</p>
            <p>• - List item for bullet points</p>
            <p>• [Link text](url) for links</p>
            <p>• ![Alt text](image-url) for images</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
