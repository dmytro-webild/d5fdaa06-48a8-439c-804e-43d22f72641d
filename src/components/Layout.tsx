import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="Lumli Digital"
          logoSrc="https://storage.googleapis.com/webild/users/user_3FlzQsxiYdrM4aXHZmSOeQNKP1F/uploaded-1795968650606-qis5gmql.png"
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
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Integrations",
              href: "#integrations"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Book Call",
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
          logoSrc="https://storage.googleapis.com/webild/users/user_3FlzQsxiYdrM4aXHZmSOeQNKP1F/uploaded-1795968650606-qis5gmql.png"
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
                  text: "lumlidigital.info@gmail.com",
                  href: "mailto:hello@lumlidigital.com"
                },
                {
                  text: "",
                  href: "#contact"
                },
                {
                  text: "",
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
          copyright="© 2026 Lumli Digital."
          successText="Thank you for subscribing!"
          sendingText="Sending request..."
          errorText="Unable to subscribe, please try again."
        />
      </footer>
    </div>
  );
}
