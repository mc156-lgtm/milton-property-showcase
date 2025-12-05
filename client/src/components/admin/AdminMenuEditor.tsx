import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Construction } from "lucide-react";

export default function AdminMenuEditor() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Menu Editor</CardTitle>
        <CardDescription>
          Manage navigation menu items, links, and submenus
        </CardDescription>
      </CardHeader>
      <CardContent className="p-12 text-center">
        <Construction className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground mb-4">Menu editor coming soon</p>
        <p className="text-sm text-muted-foreground">
          This feature will allow you to add, remove, and reorder menu items
        </p>
      </CardContent>
    </Card>
  );
}
