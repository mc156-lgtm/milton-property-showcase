import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Construction } from "lucide-react";

const PlaceholderComponent = ({ title, description }: { title: string; description: string }) => (
  <Card>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="p-12 text-center">
      <Construction className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
      <p className="text-muted-foreground mb-4">{title} coming soon</p>
      <p className="text-sm text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

export function AdminHeaderEditor() {
  return <PlaceholderComponent 
    title="Header Editor" 
    description="Manage compliance links and header content"
  />;
}

export function AdminFooterEditor() {
  return <PlaceholderComponent 
    title="Footer Editor" 
    description="Customize footer links, logos, and layout"
  />;
}

export function AdminMediaLibrary() {
  return <PlaceholderComponent 
    title="Media Library" 
    description="Upload and manage images, documents, and media files"
  />;
}

export function AdminThemeSettings() {
  return <PlaceholderComponent 
    title="Theme Settings" 
    description="Customize colors, fonts, and visual design"
  />;
}

export function AdminSEOSettings() {
  return <PlaceholderComponent 
    title="SEO Settings" 
    description="Manage meta tags, titles, and search engine optimization"
  />;
}

export function AdminComplianceDocs() {
  return <PlaceholderComponent 
    title="Compliance Documents" 
    description="Upload and manage legal compliance documents"
  />;
}
