import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Instagram, Twitter, Youtube, Facebook, Linkedin, MessageCircle, Save, Eye, EyeOff } from "lucide-react";
import { TikTok } from "@/components/icons/TikTok";

const platformIcons: Record<string, any> = {
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
  facebook: Facebook,
  linkedin: Linkedin,
  tiktok: TikTok,
  whatsapp: MessageCircle,
};

const platformLabels: Record<string, string> = {
  instagram: "Instagram",
  twitter: "X / Twitter",
  youtube: "YouTube",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  whatsapp: "WhatsApp",
};

export default function AdminSocialMedia() {
  const { data: socialLinks, refetch } = trpc.socialMedia.list.useQuery();
  const updateMutation = trpc.socialMedia.update.useMutation();
  const toggleMutation = trpc.socialMedia.toggleVisibility.useMutation();

  const [editedLinks, setEditedLinks] = useState<Record<string, string>>({});

  const handleSave = async (platform: string) => {
    const url = editedLinks[platform];
    if (!url) {
      toast.error("URL cannot be empty");
      return;
    }

    try {
      await updateMutation.mutateAsync({ platform, url });
      toast.success(`${platformLabels[platform]} updated successfully`);
      refetch();
      setEditedLinks(prev => {
        const next = { ...prev };
        delete next[platform];
        return next;
      });
    } catch (error) {
      toast.error("Failed to update social media link");
    }
  };

  const handleToggleVisibility = async (platform: string, currentVisible: number) => {
    try {
      await toggleMutation.mutateAsync({ platform, visible: currentVisible ? 0 : 1 });
      toast.success(`${platformLabels[platform]} ${currentVisible ? 'hidden' : 'shown'}`);
      refetch();
    } catch (error) {
      toast.error("Failed to toggle visibility");
    }
  };

  const getUrl = (platform: string) => {
    if (editedLinks[platform] !== undefined) {
      return editedLinks[platform];
    }
    return socialLinks?.find(s => s.platform === platform)?.url || "";
  };

  const isEdited = (platform: string) => {
    return editedLinks[platform] !== undefined;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Social Media Links</h2>
        <p className="text-muted-foreground">Manage your social media profiles. These links will appear in the footer and other parts of your website.</p>
      </div>

      <div className="grid gap-4">
        {socialLinks?.map((link) => {
          const Icon = platformIcons[link.platform];
          const label = platformLabels[link.platform];
          
          return (
            <Card key={link.platform}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {Icon && <Icon className="h-5 w-5" />}
                    <CardTitle className="text-lg">{label}</CardTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleToggleVisibility(link.platform, link.visible)}
                  >
                    {link.visible ? (
                      <>
                        <Eye className="h-4 w-4 mr-2" />
                        Visible
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-4 w-4 mr-2" />
                        Hidden
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <Label htmlFor={`url-${link.platform}`} className="sr-only">URL</Label>
                    <Input
                      id={`url-${link.platform}`}
                      value={getUrl(link.platform)}
                      onChange={(e) => setEditedLinks(prev => ({ ...prev, [link.platform]: e.target.value }))}
                      placeholder={`Enter ${label} URL`}
                    />
                  </div>
                  <Button
                    onClick={() => handleSave(link.platform)}
                    disabled={!isEdited(link.platform) || updateMutation.isPending}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                </div>
                {link.platform === 'whatsapp' && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Format: https://wa.me/PHONENUMBER (e.g., https://wa.me/19174167433)
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
