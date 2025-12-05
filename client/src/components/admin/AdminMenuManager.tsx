import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Edit, Trash2, GripVertical, ExternalLink } from "lucide-react";

// List of all current pages on the website
const AVAILABLE_PAGES = [
  { label: "Home", url: "/" },
  { label: "Properties", url: "/properties" },
  { label: "Featured Listings", url: "/featured-listings" },
  { label: "Neighborhoods", url: "/neighborhoods" },
  { label: "Blog", url: "/blog" },
  { label: "About", url: "/about" },
  { label: "Contact", url: "/contact" },
  { label: "Buy", url: "/buy" },
  { label: "Sell", url: "/sell" },
  { label: "Rent", url: "/rent" },
  { label: "Fair Housing Notice", url: "/fair-housing" },
  { label: "Standard Operating Procedure", url: "/sop" },
  { label: "ADA Disclosure", url: "/ada-disclosure" },
  { label: "FARE Act", url: "/fare-act" },
  { label: "Co-op vs Condo", url: "/coop-vs-condo" },
  { label: "Closing Costs", url: "/closing-costs" },
  { label: "Market Data", url: "/market-data" },
  { label: "Rental Requirements", url: "/rental-requirements" },
  { label: "Transit Guide", url: "/transit-guide" },
  { label: "Mortgage Lenders", url: "/mortgage-lenders" },
  { label: "Custom URL", url: "" }, // For manual entry
];

export default function AdminMenuManager() {
  const { data: menuItems, refetch } = trpc.menu.list.useQuery();
  const createMutation = trpc.menu.create.useMutation();
  const updateMutation = trpc.menu.update.useMutation();
  const deleteMutation = trpc.menu.delete.useMutation();

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [newItem, setNewItem] = useState({
    label: "",
    url: "",
    isExternal: 0,
  });

  const handleCreate = async () => {
    if (!newItem.label || !newItem.url) {
      toast.error("Label and URL are required");
      return;
    }

    try {
      // Get max order
      const maxOrder = menuItems?.reduce((max, item) => Math.max(max, item.order), 0) || 0;
      
      await createMutation.mutateAsync({
        ...newItem,
        order: maxOrder + 1,
      });
      toast.success("Menu item created successfully");
      setIsCreateDialogOpen(false);
      setNewItem({ label: "", url: "", isExternal: 0 });
      refetch();
    } catch (error) {
      toast.error("Failed to create menu item");
    }
  };

  const handleUpdate = async () => {
    if (!editingItem) return;

    try {
      await updateMutation.mutateAsync({
        id: editingItem.id,
        label: editingItem.label,
        url: editingItem.url,
        isExternal: editingItem.isExternal,
        visible: editingItem.visible,
      });
      toast.success("Menu item updated successfully");
      setEditingItem(null);
      refetch();
    } catch (error) {
      toast.error("Failed to update menu item");
    }
  };

  const handleDelete = async (id: number, label: string) => {
    if (!confirm(`Are you sure you want to delete "${label}"?`)) return;

    try {
      await deleteMutation.mutateAsync({ id });
      toast.success("Menu item deleted successfully");
      refetch();
    } catch (error) {
      toast.error("Failed to delete menu item");
    }
  };

  const handleToggleVisibility = async (item: any) => {
    try {
      await updateMutation.mutateAsync({
        id: item.id,
        visible: item.visible ? 0 : 1,
      });
      refetch();
    } catch (error) {
      toast.error("Failed to toggle visibility");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Menu Management</h2>
          <p className="text-muted-foreground">Manage navigation menu items</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Menu Item
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Menu Item</DialogTitle>
              <DialogDescription>Create a new navigation menu item</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="new-label">Label</Label>
                <Input
                  id="new-label"
                  value={newItem.label}
                  onChange={(e) => setNewItem(prev => ({ ...prev, label: e.target.value }))}
                  placeholder="Home"
                />
              </div>
              <div>
                <Label htmlFor="page-select">Select Page</Label>
                <Select
                  value={newItem.url}
                  onValueChange={(value) => {
                    const page = AVAILABLE_PAGES.find(p => p.url === value);
                    if (page && page.url) {
                      setNewItem(prev => ({ ...prev, url: value, label: prev.label || page.label }));
                    } else {
                      // Custom URL selected
                      setNewItem(prev => ({ ...prev, url: "" }));
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a page or enter custom URL" />
                  </SelectTrigger>
                  <SelectContent>
                    {AVAILABLE_PAGES.map((page) => (
                      <SelectItem key={page.url || "custom"} value={page.url || "custom"}>
                        {page.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="new-url">URL {!newItem.url && "(Custom)"}</Label>
                <Input
                  id="new-url"
                  value={newItem.url}
                  onChange={(e) => setNewItem(prev => ({ ...prev, url: e.target.value }))}
                  placeholder="/about or https://example.com"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="new-external"
                  checked={newItem.isExternal === 1}
                  onCheckedChange={(checked) => setNewItem(prev => ({ ...prev, isExternal: checked ? 1 : 0 }))}
                />
                <Label htmlFor="new-external">External Link</Label>
              </div>
              <Button onClick={handleCreate} disabled={createMutation.isPending}>
                Create
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {menuItems?.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {item.label}
                      {item.isExternal === 1 && <ExternalLink className="h-4 w-4" />}
                    </CardTitle>
                    <CardDescription>{item.url}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={item.visible === 1}
                    onCheckedChange={() => handleToggleVisibility(item)}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingItem(item)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(item.id, item.label)}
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
      <Dialog open={!!editingItem} onOpenChange={(open) => !open && setEditingItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Menu Item</DialogTitle>
          </DialogHeader>
          {editingItem && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-label">Label</Label>
                <Input
                  id="edit-label"
                  value={editingItem.label}
                  onChange={(e) => setEditingItem({ ...editingItem, label: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-page-select">Select Page</Label>
                <Select
                  value={editingItem.url}
                  onValueChange={(value) => {
                    const page = AVAILABLE_PAGES.find(p => p.url === value);
                    if (page && page.url) {
                      setEditingItem({ ...editingItem, url: value });
                    } else {
                      setEditingItem({ ...editingItem, url: "" });
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a page or enter custom URL" />
                  </SelectTrigger>
                  <SelectContent>
                    {AVAILABLE_PAGES.map((page) => (
                      <SelectItem key={page.url || "custom"} value={page.url || "custom"}>
                        {page.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-url">URL {!editingItem.url && "(Custom)"}</Label>
                <Input
                  id="edit-url"
                  value={editingItem.url}
                  onChange={(e) => setEditingItem({ ...editingItem, url: e.target.value })}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="edit-external"
                  checked={editingItem.isExternal === 1}
                  onCheckedChange={(checked) => setEditingItem({ ...editingItem, isExternal: checked ? 1 : 0 })}
                />
                <Label htmlFor="edit-external">External Link</Label>
              </div>
              <Button onClick={handleUpdate} disabled={updateMutation.isPending}>
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
