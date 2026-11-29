import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="Lumli Digital"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "Integrations",
              href: "#integrations"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Book Intake Call",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Client Area",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="Lumli Digital"
          description="Done-for-you roofing lead generation through targeted Facebook and Instagram advertising."
          subscribe={{
            placeholder: "Enter your work email",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Roofing Lead Gen",
                  href: "#services"
                },
                {
                  text: "Ad Campaign Setup",
                  href: "#process"
                },
                {
                  text: "System Integrations",
                  href: "#integrations"
                },
                {
                  text: "Guarantee Terms",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Agency",
              links: [
                {
                  text: "Overview",
                  href: "#hero"
                },
                {
                  text: "Our Process",
                  href: "#process"
                },
                {
                  text: "Client Results",
                  href: "#testimonial"
                },
                {
                  text: "Schedule Call",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Roofing Growth FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact Support",
                  href: "#contact"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "hello@lumlidigital.com",
                  href: "mailto:hello@lumlidigital.com"
                },
                {
                  text: "100 Pine St, Suite 1200",
                  href: "#contact"
                },
                {
                  text: "San Francisco, CA 94111",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "Facebook",
              href: "#"
            },
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "LinkedIn",
              href: "#"
            }
          ]}
          copyright="© 2026 Lumli Digital. All rights reserved."
          successText="Thank you for subscribing!"
          sendingText="Sending request..."
          errorText="Unable to subscribe, please try again."
        />
      </footer>
    </div>
  );
}
