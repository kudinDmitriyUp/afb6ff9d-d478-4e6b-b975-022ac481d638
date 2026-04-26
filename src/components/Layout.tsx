import FooterSimpleCard from '@/components/sections/footer/FooterSimpleCard';
import NavbarCentered from '@/components/ui/NavbarCentered';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  const navItems = [
  {
    "name": "Attractions",
    "href": "#features"
  },
  {
    "name": "Tickets",
    "href": "#pricing"
  },
  {
    "name": "Reviews",
    "href": "#testimonials"
  },
  {
    "name": "FAQ",
    "href": "#faq"
  },
  { name: "Contact", href: "/contact" },

];

  return (
    <>
      <NavbarCentered
      logo="AquaPulse"
      ctaButton={{
        text: "Book Now",
        href: "#contact",
      }}
     navItems={navItems} />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleCard
      brand="AquaPulse"
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "Park Map",
              href: "#",
            },
            {
              label: "Attractions",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Help Center",
              href: "#",
            },
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
      copyright="© 2024 AquaPulse Waterpark. All rights reserved."
      links={[
        {
          label: "Terms of Service",
          href: "#",
        },
      ]}
    />
    </>
  );
}
