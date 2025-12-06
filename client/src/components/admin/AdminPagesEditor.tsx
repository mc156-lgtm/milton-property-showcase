import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Plus, Edit, Trash2, Eye, Save } from "lucide-react";
import { Streamdown } from "streamdown";

export default function AdminPagesEditor() {
  const { data: pages, refetch } = trpc.pages.list.useQuery();
  const createMutation = trpc.pages.create.useMutation();
  const updateMutation = trpc.pages.update.useMutation();
  const deleteMutation = trpc.pages.delete.useMutation();

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<any>(null);
  const [newPage, setNewPage] = useState({
    slug: "",
    title: "",
    content: "",
    headerImage: "",
    metaTitle: "",
    metaDescription: "",
  });

  const handleCreate = async () => {
    if (!newPage.slug || !newPage.title) {
      toast.error("Slug and title are required");
      return;
    }

    try {
      await createMutation.mutateAsync(newPage);
      toast.success("Page created successfully");
      setIsCreateDialogOpen(false);
      setNewPage({
        slug: "",
        title: "",
        content: "",
        headerImage: "",
        metaTitle: "",
        metaDescription: "",
      });
      refetch();
    } catch (error) {
      toast.error("Failed to create page");
    }
  };

  const handleUpdate = async () => {
    if (!editingPage) return;

    try {
      await updateMutation.mutateAsync({
        id: editingPage.id,
        title: editingPage.title,
        content: editingPage.content,
        headerImage: editingPage.headerImage,
        metaTitle: editingPage.metaTitle,
        metaDescription: editingPage.metaDescription,
      });
      toast.success("Page updated successfully");
      setEditingPage(null);
      refetch();
    } catch (error) {
      toast.error("Failed to update page");
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
      await deleteMutation.mutateAsync({ id });
      toast.success("Page deleted successfully");
      refetch();
    } catch (error) {
      toast.error("Failed to delete page");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Pages Editor</h2>
          <p className="text-muted-foreground">Create and edit content pages with markdown support</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Page
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Page</DialogTitle>
              <DialogDescription>Add a new content page to your website</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="new-slug">Slug (URL)</Label>
                <Input
                  id="new-slug"
                  value={newPage.slug}
                  onChange={(e) => setNewPage(prev => ({ ...prev, slug: e.target.value }))}
                  placeholder="about-us"
                />
              </div>
              <div>
                <Label htmlFor="new-title">Page Title</Label>
                <Input
                  id="new-title"
                  value={newPage.title}
                  onChange={(e) => setNewPage(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="About Us"
                />
              </div>
              <div>
                <Label htmlFor="new-content">Content (Markdown)</Label>
                <Textarea
                  id="new-content"
                  value={newPage.content}
                  onChange={(e) => setNewPage(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Write your content in markdown..."
                  rows={10}
                />
              </div>
              <Button onClick={handleCreate} disabled={createMutation.isPending}>
                Create Page
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {pages?.map((page) => (
          <Card key={page.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{page.title}</CardTitle>
                  <CardDescription>/{page.slug}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingPage(page)}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(page.id, page.title)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editingPage} onOpenChange={(open) => !open && setEditingPage(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Page: {editingPage?.title}</DialogTitle>
          </DialogHeader>
          {editingPage && (
            <Tabs defaultValue="edit">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="edit">Edit</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>
              <TabsContent value="edit" className="space-y-4">
                <div>
                  <Label htmlFor="edit-title">Page Title</Label>
                  <Input
                    id="edit-title"
                    value={editingPage.title}
                    onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-content">Content (Markdown)</Label>
                  <Textarea
                    id="edit-content"
                    value={editingPage.content || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })}
                    rows={15}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-header-image">Header Image URL</Label>
                  <Input
                    id="edit-header-image"
                    value={editingPage.headerImage || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, headerImage: e.target.value })}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-meta-title">Meta Title (SEO)</Label>
                  <Input
                    id="edit-meta-title"
                    value={editingPage.metaTitle || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, metaTitle: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-meta-description">Meta Description (SEO)</Label>
                  <Textarea
                    id="edit-meta-description"
                    value={editingPage.metaDescription || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, metaDescription: e.target.value })}
                    rows={3}
                  />
                </div>
                <Button onClick={handleUpdate} disabled={updateMutation.isPending}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </TabsContent>
              <TabsContent value="preview" className="prose dark:prose-invert max-w-none">
                <h1>{editingPage.title}</h1>
                <Streamdown>{editingPage.content || ""}</Streamdown>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
