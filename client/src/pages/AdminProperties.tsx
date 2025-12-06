import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Search, Star, Trash2, Edit, CheckSquare, Square, Copy, Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function AdminProperties() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data: allProperties, isLoading, refetch } = trpc.properties.list.useQuery({ 
    search,
    availableOnly: false 
  });

  // Filter properties based on status
  const properties = allProperties?.filter(p => {
    if (statusFilter === "all") return true;
    if (statusFilter === "active") return p.rented === 0;
    if (statusFilter === "rented") return p.rented === 1 && p.status !== "sold";
    if (statusFilter === "sold") return p.status === "sold";
    return true;
  });

  // Handle Select All
  const handleSelectAll = () => {
    if (selectedIds.length === properties?.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(properties?.map(p => p.id) || []);
    }
  };

  const isAllSelected = properties && properties.length > 0 && selectedIds.length === properties.length;

  const utils = trpc.useUtils();

  const updateProperty = trpc.properties.update.useMutation({
    onMutate: async (variables) => {
      // Cancel outgoing refetches
      await utils.properties.list.cancel();
      
      // Snapshot previous value
      const previousProperties = utils.properties.list.getData();
      
      // Optimistically update the cache
      utils.properties.list.setData(
        { search, availableOnly: false },
        (old) => {
          if (!old) return old;
          return old.map((p) =>
            p.id === variables.id ? { ...p, ...variables.data } : p
          );
        }
      );
      
      return { previousProperties };
    },
    onSuccess: () => {
      toast.success("Property updated");
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previousProperties) {
        utils.properties.list.setData(
          { search, availableOnly: false },
          context.previousProperties
        );
      }
      toast.error("Failed to update property");
    },
    onSettled: () => {
      // Refetch to ensure sync with server
      utils.properties.list.invalidate();
    }
  });

  const deleteProperty = trpc.properties.delete.useMutation({
    onSuccess: () => {
      toast.success("Property deleted");
      refetch();
    },
    onError: () => {
      toast.error("Failed to delete property");
    }
  });

  const duplicateProperty = trpc.properties.duplicate.useMutation({
    onSuccess: (data) => {
      toast.success("Property duplicated successfully");
      refetch();
      // Optionally navigate to edit the new property
      // setLocation(`/admin/properties/edit/${data.id}`);
    },
    onError: () => {
      toast.error("Failed to duplicate property");
    }
  });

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
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/admin">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
            Manage Properties
          </h1>
          <p className="text-muted-foreground">
            View and manage all property listings
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search properties by address, neighborhood..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Properties</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="rented">Rented</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Select All Checkbox */}
        {properties && properties.length > 0 && (
          <Card className="mb-4">
            <CardContent className="p-4">
              <button
                onClick={handleSelectAll}
                className="flex items-center gap-2 hover:bg-muted p-2 rounded transition-colors"
              >
                {isAllSelected ? (
                  <CheckSquare className="h-5 w-5 text-primary" />
                ) : (
                  <Square className="h-5 w-5 text-muted-foreground" />
                )}
                <span className="font-medium">
                  {isAllSelected ? "Deselect All" : "Select All"} ({properties.length} properties)
                </span>
              </button>
            </CardContent>
          </Card>
        )}

        {/* Bulk Actions Toolbar */}
        {selectedIds.length > 0 && (
          <Card className="mb-6 bg-primary/10 border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="font-medium">
                    {selectedIds.length} {selectedIds.length === 1 ? 'property' : 'properties'} selected
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedIds([])}
                  >
                    Clear Selection
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={updateProperty.isPending}
                    onClick={async () => {
                      const ids = [...selectedIds];
                      setSelectedIds([]);
                      toast.info(`Updating ${ids.length} properties...`);
                      
                      let success = 0;
                      for (const id of ids) {
                        try {
                          await updateProperty.mutateAsync({ id, data: { featured: 1 } });
                          success++;
                        } catch (error) {
                          console.error(`Failed to update property ${id}:`, error);
                        }
                      }
                      
                      if (success === ids.length) {
                        toast.success(`${success} properties marked as featured`);
                      } else {
                        toast.warning(`${success}/${ids.length} properties updated`);
                      }
                      refetch();
                    }}
                  >
                    {updateProperty.isPending ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Star className="h-4 w-4 mr-2" />
                    )}
                    Mark Featured
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={updateProperty.isPending}
                    onClick={async () => {
                      const ids = [...selectedIds];
                      setSelectedIds([]);
                      toast.info(`Updating ${ids.length} properties...`);
                      
                      let success = 0;
                      for (const id of ids) {
                        try {
                          await updateProperty.mutateAsync({ id, data: { status: 'rented' } });
                          success++;
                        } catch (error) {
                          console.error(`Failed to update property ${id}:`, error);
                        }
                      }
                      
                      if (success === ids.length) {
                        toast.success(`${success} properties marked as rented`);
                      } else {
                        toast.warning(`${success}/${ids.length} properties updated`);
                      }
                      refetch();
                    }}
                  >
                    {updateProperty.isPending ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : null}
                    Mark Rented
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    disabled={deleteProperty.isPending}
                    onClick={async () => {
                      if (confirm(`Delete ${selectedIds.length} properties?`)) {
                        const ids = [...selectedIds];
                        setSelectedIds([]);
                        toast.info(`Deleting ${ids.length} properties...`);
                        
                        let success = 0;
                        for (const id of ids) {
                          try {
                            await deleteProperty.mutateAsync(id);
                            success++;
                          } catch (error) {
                            console.error(`Failed to delete property ${id}:`, error);
                          }
                        }
                        
                        if (success === ids.length) {
                          toast.success(`${success} properties deleted`);
                        } else {
                          toast.warning(`${success}/${ids.length} properties deleted`);
                        }
                        refetch();
                      }
                    }}
                  >
                    {deleteProperty.isPending ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4 mr-2" />
                    )}
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Properties List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : properties && properties.length > 0 ? (
          <div className="space-y-4">
            {properties.map((property) => {
              const images = property.images ? JSON.parse(property.images) : [];
              return (
                <Card key={property.id}>
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      {/* Checkbox */}
                      <div className="flex-shrink-0 pt-1">
                        <button
                          onClick={() => {
                            setSelectedIds(prev => 
                              prev.includes(property.id)
                                ? prev.filter(id => id !== property.id)
                                : [...prev, property.id]
                            );
                          }}
                          className="p-1 hover:bg-muted rounded transition-colors"
                        >
                          {selectedIds.includes(property.id) ? (
                            <CheckSquare className="h-5 w-5 text-primary" />
                          ) : (
                            <Square className="h-5 w-5 text-muted-foreground" />
                          )}
                        </button>
                      </div>
                      {/* Image Gallery */}
                      {images.length > 0 && (
                        <div className="w-48 flex-shrink-0">
                          <div className="grid grid-cols-2 gap-2">
                            {images.slice(0, 4).map((img: string, idx: number) => (
                              <img
                                key={idx}
                                src={img}
                                alt={`${property.address} ${idx + 1}`}
                                className="w-full h-20 object-cover rounded"
                              />
                            ))}
                          </div>
                          {images.length > 4 && (
                            <p className="text-xs text-muted-foreground mt-1 text-center">
                              +{images.length - 4} more
                            </p>
                          )}
                        </div>
                      )}

                      {/* Details */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{property.address}</h3>
                            <p className="text-sm text-muted-foreground">
                              {[property.neighborhood, property.borough, property.zipcode]
                                .filter(Boolean)
                                .join(", ")}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-primary text-lg">
                              ${property.price.toLocaleString()}/mo
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          {property.bedrooms && <span>{property.bedrooms} bed</span>}
                          {property.bathrooms && <span>{property.bathrooms} bath</span>}
                          {property.squareFeet && <span>{property.squareFeet} sqft</span>}
                          <span>{images.length} photos</span>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          <Button
                            size="sm"
                            variant={property.featured === 1 ? "default" : "outline"}
                            disabled={updateProperty.isPending}
                            onClick={() => {
                              if (updateProperty.isPending) return;
                              updateProperty.mutate({ 
                                id: property.id, 
                                data: { featured: property.featured === 1 ? 0 : 1 } 
                              });
                            }}
                          >
                            {updateProperty.isPending ? (
                              <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                            ) : (
                              <Star className="h-4 w-4 mr-1" />
                            )}
                            {property.featured === 1 ? "Featured" : "Feature"}
                          </Button>

                          <Button
                            size="sm"
                            variant={property.rented === 1 ? "secondary" : "outline"}
                            disabled={updateProperty.isPending}
                            onClick={() => {
                              if (updateProperty.isPending) return;
                              updateProperty.mutate({ 
                                id: property.id, 
                                data: { rented: property.rented === 1 ? 0 : 1 } 
                              });
                            }}
                          >
                            {updateProperty.isPending && <Loader2 className="h-4 w-4 mr-1 animate-spin" />}
                            {property.rented === 1 ? "Mark Available" : "Mark Rented"}
                          </Button>

                          <Link href={`/admin/properties/edit/${property.id}`}>
                            <Button size="sm" variant="default">
                              <Edit className="h-4 w-4 mr-1" />
                              Edit Listing
                            </Button>
                          </Link>

                          <Button
                            size="sm"
                            variant="outline"
                            disabled={duplicateProperty.isPending}
                            onClick={() => {
                              if (duplicateProperty.isPending) return;
                              if (confirm(`Duplicate ${property.address}?`)) {
                                duplicateProperty.mutate(property.id);
                              }
                            }}
                          >
                            <Copy className="h-4 w-4 mr-1" />
                            Duplicate
                          </Button>

                          <Button
                            size="sm"
                            variant="outline"
                            className="text-destructive hover:text-destructive"
                            disabled={deleteProperty.isPending}
                            onClick={() => {
                              if (deleteProperty.isPending) return;
                              if (confirm(`Delete ${property.address}?`)) {
                                deleteProperty.mutate(property.id);
                              }
                            }}
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Delete
                          </Button>

                          {property.featured === 1 && (
                            <Badge variant="secondary">Featured</Badge>
                          )}
                          {property.rented === 1 && (
                            <Badge variant="outline">Rented</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No properties found</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
