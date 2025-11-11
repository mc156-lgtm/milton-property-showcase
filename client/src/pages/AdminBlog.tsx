import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Edit, Trash2, Calendar } from "lucide-react";
import { toast } from "sonner";

export default function AdminBlog() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);
  
  const { data: posts, isLoading } = trpc.blog.list.useQuery();
  const utils = trpc.useUtils();
  
  const createMutation = trpc.blog.create.useMutation({
    onSuccess: () => {
      utils.blog.list.invalidate();
      setIsCreateOpen(false);
      toast.success("Blog post created successfully");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create blog post");
    },
  });

  const updateMutation = trpc.blog.update.useMutation({
    onSuccess: () => {
      utils.blog.list.invalidate();
      setEditingPost(null);
      toast.success("Blog post updated successfully");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update blog post");
    },
  });

  const deleteMutation = trpc.blog.delete.useMutation({
    onSuccess: () => {
      utils.blog.list.invalidate();
      toast.success("Blog post deleted successfully");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete blog post");
    },
  });

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const title = formData.get("title") as string;
    const slug = formData.get("slug") as string;
    const excerpt = formData.get("excerpt") as string;
    const content = formData.get("content") as string;
    const category = formData.get("category") as string;
    const featuredImage = formData.get("featuredImage") as string;
    
    createMutation.mutate({
      title,
      slug,
      excerpt: excerpt || undefined,
      content,
      category: category || undefined,
      featuredImage: featuredImage || undefined,
      publishedAt: new Date(),
    });
  };

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingPost) return;
    
    const formData = new FormData(e.currentTarget);
    
    updateMutation.mutate({
      id: editingPost.id,
      data: {
        title: formData.get("title") as string,
        slug: formData.get("slug") as string,
        excerpt: formData.get("excerpt") as string || undefined,
        content: formData.get("content") as string,
        category: formData.get("category") as string || undefined,
        featuredImage: formData.get("featuredImage") as string || undefined,
      },
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      deleteMutation.mutate(id);
    }
  };

  const categories = ["Market Updates", "Neighborhood Guides", "Rental Tips", "NYC Living"];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-4xl font-bold mb-2">Blog Management</h1>
            <p className="text-muted-foreground">Create and manage blog posts</p>
          </div>
          
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Post
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create Blog Post</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <Label htmlFor="title">Title *</Label>
                  <Input id="title" name="title" required />
                </div>
                <div>
                  <Label htmlFor="slug">Slug *</Label>
                  <Input 
                    id="slug" 
                    name="slug" 
                    required 
                    placeholder="url-friendly-slug"
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select name="category">
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <Textarea 
                    id="excerpt" 
                    name="excerpt" 
                    rows={2}
                    placeholder="Brief summary..."
                  />
                </div>
                <div>
                  <Label htmlFor="content">Content *</Label>
                  <Textarea 
                    id="content" 
                    name="content" 
                    required 
                    rows={10}
                    placeholder="Write your blog post content..."
                  />
                </div>
                <div>
                  <Label htmlFor="featuredImage">Featured Image URL</Label>
                  <Input 
                    id="featuredImage" 
                    name="featuredImage" 
                    type="url"
                    placeholder="https://..."
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="outline" onClick={() => setIsCreateOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createMutation.isPending}>
                    {createMutation.isPending ? "Creating..." : "Create Post"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {posts && posts.length > 0 ? (
            posts.map((post) => (
              <Card key={post.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-serif text-xl font-bold mb-2">{post.title}</h3>
                      {post.excerpt && (
                        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        {post.category && (
                          <span className="px-2 py-1 bg-primary/10 text-primary rounded">
                            {post.category}
                          </span>
                        )}
                        {post.publishedAt && (
                          <span className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {new Date(post.publishedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Dialog open={editingPost?.id === post.id} onOpenChange={(open) => !open && setEditingPost(null)}>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingPost(post)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Edit Blog Post</DialogTitle>
                          </DialogHeader>
                          <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                              <Label htmlFor="edit-title">Title *</Label>
                              <Input 
                                id="edit-title" 
                                name="title" 
                                defaultValue={post.title}
                                required 
                              />
                            </div>
                            <div>
                              <Label htmlFor="edit-slug">Slug *</Label>
                              <Input 
                                id="edit-slug" 
                                name="slug" 
                                defaultValue={post.slug}
                                required 
                              />
                            </div>
                            <div>
                              <Label htmlFor="edit-category">Category</Label>
                              <Select name="category" defaultValue={post.category || undefined}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                  {categories.map((cat) => (
                                    <SelectItem key={cat} value={cat}>
                                      {cat}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label htmlFor="edit-excerpt">Excerpt</Label>
                              <Textarea 
                                id="edit-excerpt" 
                                name="excerpt" 
                                defaultValue={post.excerpt || ""}
                                rows={2}
                              />
                            </div>
                            <div>
                              <Label htmlFor="edit-content">Content *</Label>
                              <Textarea 
                                id="edit-content" 
                                name="content" 
                                defaultValue={post.content || ""}
                                required 
                                rows={10}
                              />
                            </div>
                            <div>
                              <Label htmlFor="edit-featuredImage">Featured Image URL</Label>
                              <Input 
                                id="edit-featuredImage" 
                                name="featuredImage" 
                                defaultValue={post.featuredImage || ""}
                                type="url"
                              />
                            </div>
                            <div className="flex gap-2 justify-end">
                              <Button type="button" variant="outline" onClick={() => setEditingPost(null)}>
                                Cancel
                              </Button>
                              <Button type="submit" disabled={updateMutation.isPending}>
                                {updateMutation.isPending ? "Saving..." : "Save Changes"}
                              </Button>
                            </div>
                          </form>
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(post.id)}
                        disabled={deleteMutation.isPending}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground mb-4">No blog posts yet</p>
                <Button onClick={() => setIsCreateOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Post
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
