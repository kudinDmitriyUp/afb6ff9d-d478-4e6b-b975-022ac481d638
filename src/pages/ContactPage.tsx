import React from "react";
import { routes } from "@/routes";
import NavbarCentered from "@/components/ui/NavbarCentered"; // Corrected import path
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterSimple from "@/components/sections/footer/FooterSimple";

const ContactPage: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <NavbarCentered
        logo="Brand"
        navItems={routes.map((r) => ({ name: r.label, href: r.path }))}
        ctaButton={{ text: "Get Started", href: "/contact" }}
      />
      <main className="flex-grow">
        <ContactSplitForm
          title="Get in touch"
          description="We'd love to hear from you! Fill out the form below and we'll get back to you as soon as possible."
          form={{
            nameLabel: "Name",
            emailLabel: "Email",
            messageLabel: "Message",
            submitButtonText: "Send Message",
            namePlaceholder: "Your Name",
            emailPlaceholder: "your@email.com",
            messagePlaceholder: "How can we help you?",
          }}
          contactInfo={{
            email: "support@brand.com",
            phone: "+1 (555) 123-4567",
            address: "123 Main St, Anytown, USA",
          }}
          socialLinks={[
            { name: "Twitter", href: "#" },
            { name: "LinkedIn", href: "#" },
            { name: "Facebook", href: "#" },
          ]}
        />
      </main>
      <FooterSimple
        logo="Brand"
        description="Building the future, one pixel at a time."
        socialLinks={[
          { name: "Twitter", href: "#" },
          { name: "LinkedIn", href: "#" },
          { name: "Facebook", href: "#" },
        ]}
        links={[
          {
            title: "Product",
            items: [
              { name: "Features", href: "/features" },
              { name: "Pricing", href: "/pricing" },
              { name: "Integrations", href: "#" },
            ],
          },
          {
            title: "Company",
            items: [
              { name: "About Us", href: "/about" },
              { name: "Contact", href: "/contact" },
              { name: "Blog", href: "/blog" },
            ],
          },
          {
            title: "Legal",
            items: [
              { name: "Privacy Policy", href: "/privacy-policy" },
              { name: "Terms of Service", href: "/terms-of-service" },
            ],
          },
        ]}
        copyright="© 2024 Brand. All rights reserved."
      />
    </div>
  );
};

export default ContactPage;