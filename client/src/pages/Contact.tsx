import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { AGENT_INFO } from "@/const";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Linkedin, Youtube, Twitter, MessageCircle } from "lucide-react";
import { TikTok } from "@/components/icons/TikTok";
import { toast } from "sonner";
import { trackEvent } from "@/lib/analytics";
import { trpc } from "@/lib/trpc";

export default function Contact() {
  const { data: socialLinks } = trpc.socialMedia.list.useQuery();
  const visibleLinks = socialLinks?.filter(link => link.visible === 1) || [];
  
  const platformIcons: Record<string, any> = {
    instagram: Instagram,
    facebook: Facebook,
    linkedin: Linkedin,
    youtube: Youtube,
    twitter: Twitter,
    tiktok: TikTok,
    whatsapp: MessageCircle,
  };
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Track form submission
    trackEvent('contact_form_submit', {
      name: formData.name,
      email: formData.email,
      has_phone: !!formData.phone,
    });

    // Simulate form submission
    setTimeout(() => {
      toast.success("Message sent! We'll get back to you soon.");
      setFormData({ name: "", email: "", phone: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div
        className="relative h-[400px] flex items-center justify-center"
        style={{
          backgroundImage: 'url(/images/brownstoneaigenerted.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Get In Touch
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            Let's find your perfect NYC home together
          </p>
        </div>
      </div>

      <div className="container py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header - Removed since we now have hero */}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <h2 className="font-serif text-2xl font-bold mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        Phone
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Tell me about what you're looking for..."
                        rows={6}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h2 className="font-serif text-2xl font-bold mb-6">Contact Information</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <div className="font-medium">Phone</div>
                        <a 
                          href={`tel:${AGENT_INFO.phone}`} 
                          className="text-muted-foreground hover:text-primary"
                          onClick={() => trackEvent('phone_click', { source: 'contact_page' })}
                        >
                          {AGENT_INFO.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <div className="font-medium">Email</div>
                        <a href={`mailto:${AGENT_INFO.email}`} className="text-muted-foreground hover:text-primary">
                          {AGENT_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <div className="font-medium">Office</div>
                        <div className="text-muted-foreground">
                          {AGENT_INFO.company}<br />
                          New York, NY
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <div className="font-medium">Hours</div>
                        <div className="text-muted-foreground">
                          Monday - Friday: 9am - 7pm<br />
                          Saturday: 10am - 6pm<br />
                          Sunday: 11am - 5pm
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Follow Me</h3>
                  <div className="flex gap-4 flex-wrap">
                    {visibleLinks.map((link) => {
                      const Icon = platformIcons[link.platform];
                      return Icon ? (
                        <a 
                          key={link.platform}
                          href={link.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="hover:text-primary"
                          aria-label={link.platform}
                        >
                          <Icon className="h-6 w-6" />
                        </a>
                      ) : null;
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Schedule a Showing</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Book a convenient time to view properties or discuss your needs.
                  </p>
                  <a 
                    href={AGENT_INFO.calendlyUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="block"
                    onClick={() => trackEvent('calendly_click', { source: 'contact_sidebar' })}
                  >
                    <Button className="w-full">
                      View Calendar
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
