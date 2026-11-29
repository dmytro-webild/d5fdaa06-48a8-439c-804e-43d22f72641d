import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import IntegrationsTileGrid from "@/components/sections/features/IntegrationsTileGrid";
import ProcessFluidSteps from "@/components/sections/features/ProcessFluidSteps";
import TestimonialGlassSlider from "@/components/sections/testimonial/TestimonialGlassSlider";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="Roofing lead generation"
          title="15 Qualified Roofing Leads Every Month"
          mutedTitle="Performance Guaranteed."
          description="We run targeted Facebook and Instagram ads for US roofing contractors. Get predictable enquiries so you can focus on estimates and jobs."
          primaryButton={{
            text: "Claim Your Leads",
            href: "#contact"
          }}
          secondaryButton={{
            text: "How It Works",
            href: "#services"
          }}
          variant="board"
          dashboard={{
            appName: "Lumli Digital",
            menuLabel: "Menu",
            navItems: [
              {
                label: "Dashboard",
                icon: "overview"
              },
              {
                label: "Leads Flow",
                icon: "users"
              },
              {
                label: "Campaigns",
                icon: "file"
              },
              {
                label: "Analytics",
                icon: "chart"
              }
            ],
            activeIndex: 0,
            generalLabel: "General",
            generalItems: [
              {
                label: "Settings",
                icon: "settings"
              },
              {
                label: "Help Center",
                icon: "help"
              }
            ],
            pageTitle: "Lead Overview",
            greeting: "Welcome back, Kevin",
            subline: "Live campaign performance for your roofing business.",
            stats: [
              {
                label: "Qualified Leads",
                value: "18 Leads",
                delta: "+20%",
                points: [
                  4,
                  6,
                  8,
                  12,
                  14,
                  15,
                  18
                ]
              },
              {
                label: "Monthly Target",
                value: "15 Leads",
                delta: "100%",
                points: [
                  15,
                  15,
                  15,
                  15,
                  15,
                  15,
                  15
                ]
              }
            ],
            chart: {
              title: "Monthly Lead Volume",
              legend: [
                "Delivered",
                "Target"
              ],
              bars: [
                {
                  label: "May",
                  value: 14,
                  target: 15
                },
                {
                  label: "Jun",
                  value: 16,
                  target: 15
                },
                {
                  label: "Jul",
                  value: 17,
                  target: 15
                },
                {
                  label: "Aug",
                  value: 19,
                  target: 15
                },
                {
                  label: "Sep",
                  value: 18,
                  target: 15
                },
                {
                  label: "Oct",
                  value: 21,
                  target: 15
                }
              ]
            },
            table: {
              title: "Recent Enquiries",
              columns: [
                "Service",
                "Location"
              ],
              rows: [
                {
                  title: "Roof Replacement",
                  meta: "Dallas, TX",
                  value: "10 mins ago"
                },
                {
                  title: "Storm Damage Repair",
                  meta: "Houston, TX",
                  value: "35 mins ago"
                },
                {
                  title: "Shingle Inspection",
                  meta: "Austin, TX",
                  value: "2 hours ago"
                }
              ]
            },
            promo: {
              title: "Target Achieved",
              text: "18 qualified leads generated this month.",
              progress: 1,
              button: {
                text: "Get Leads Now",
                href: "#contact"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Our Services"
          variant="metrics"
          title="Full-service advertising from setup to lead delivery"
          mutedTitle="to lead delivery"
          description="We handle targeted campaigns, homeowner qualification, and real-time lead delivery so your roofing business keeps growing."
          items={[
            {
              title: "Campaign Setup",
              heading: "Custom ads built for roofing contractors.",
              description: "We craft compelling visual creatives and localized copy tailored to homeowners needing roof repairs or full replacements.",
              points: [
                "Targeted Meta ad campaigns",
                "Localized homeowner reach",
                "High-converting ad copy"
              ],
              panel: {
                variant: "status",
                icon: "rocket",
                title: "Active Ads",
                meta: "Austin, TX",
                rows: [
                  {
                    name: "Roof Replacement Ad",
                    status: "Active",
                    tone: "done"
                  },
                  {
                    name: "Emergency Repair Ad",
                    status: "Active",
                    tone: "done"
                  },
                  {
                    name: "Storm Damage Retarget",
                    status: "In Review",
                    tone: "pending"
                  }
                ],
                note: "Campaigns are optimized for homeowners in your active service area.",
                action: "View Ads"
              }
            },
            {
              title: "Lead Screening",
              heading: "Filter out unqualified inquiries automatically.",
              description: "Our screening forms ensure every lead is a property owner within your service territory with a real project scope.",
              points: [
                "Address and zip verification",
                "Property owner confirmation",
                "Project scope details"
              ],
              panel: {
                variant: "timeline",
                icon: "tasks",
                title: "Lead Qualification",
                meta: "Live screening",
                steps: [
                  {
                    name: "Homeowner ad response",
                    time: "Just now",
                    done: true
                  },
                  {
                    name: "Zip code verified",
                    time: "Just now",
                    done: true
                  },
                  {
                    name: "Roof condition checked",
                    time: "Just now",
                    done: true
                  },
                  {
                    name: "Phone number verified",
                    time: "Pending",
                    done: false
                  }
                ],
                action: "Check Criteria"
              }
            },
            {
              title: "Direct Delivery",
              heading: "Instant notification when new leads arrive.",
              description: "Receive verified roofing leads in real time so your sales team can contact homeowners quickly and book estimates.",
              points: [
                "Instant email and SMS alerts",
                "Complete contact details",
                "Guaranteed 15 leads monthly"
              ],
              panel: {
                variant: "metrics",
                icon: "chart",
                title: "Monthly Target",
                meta: "Current month",
                stats: [
                  {
                    label: "Qualified leads",
                    value: "18",
                    delta: "+3 over min"
                  },
                  {
                    label: "Target minimum",
                    value: "15",
                    delta: "Guaranteed"
                  }
                ],
                chart: [
                  8,
                  11,
                  14,
                  15,
                  17,
                  18
                ],
                chartType: "line",
                action: "View Delivery"
              }
            }
          ]}
        />
      </div>

      <div id="integrations" data-webild-section="IntegrationsTileGrid" data-webild-section-id="IntegrationsTileGrid-1" data-section="integrations">
        <IntegrationsTileGrid
          label="System Stack"
          title="Built to connect with your roofing workflow seamlessly."
          mutedTitle="roofing workflow seamlessly."
          description="We handle ad creation, lead qualification, and instant notifications so your sales team gets roofing enquiries without manual hassle."
          button={{
            text: "Start Lead Flow",
            href: "#contact"
          }}
          items={[
            {
              name: "Facebook Ads",
              category: "Paid Media",
              icon: "Facebook"
            },
            {
              name: "Instagram Ads",
              category: "Paid Media",
              icon: "Instagram"
            },
            {
              name: "SMS Alerts",
              category: "Instant Alerts",
              icon: "MessageSquare"
            },
            {
              name: "Email Routing",
              category: "Notifications",
              icon: "Mail"
            },
            {
              name: "Phone Leads",
              category: "Direct Call",
              icon: "PhoneCall"
            },
            {
              name: "Lead Vetting",
              category: "Qualification",
              icon: "Filter"
            },
            {
              name: "Service Areas",
              category: "Geo Targeting",
              icon: "MapPin"
            },
            {
              name: "Ad Creatives",
              category: "Content",
              icon: "Image"
            },
            {
              name: "Weekly Reports",
              category: "Analytics",
              icon: "BarChart2"
            },
            {
              name: "Lead Delivery",
              category: "Real-Time",
              icon: "Send"
            },
            {
              name: "Ad Budgeting",
              category: "Campaign Control",
              icon: "Sliders"
            },
            {
              name: "Performance Lock",
              category: "Guarantee",
              icon: "ShieldCheck"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessFluidSteps" data-webild-section-id="ProcessFluidSteps-1" data-section="process">
        <ProcessFluidSteps
          tag="Our 6-step process"
          title="From targeted ads to qualified roofing jobs."
          mutedTitle="to qualified jobs."
          description="Our done-for-you advertising handles everything from audience targeting to lead qualification so you can focus on closing estimates."
          items={[
            {
              title: "Target local homeowners",
              description: "We launch tailored social media ad campaigns targeting property owners who need roof repairs or replacements in your area.",
              ui: {
                kind: "connect",
                variant: "stack",
                sources: [
                  {
                    label: "Facebook",
                    icon: "users"
                  },
                  {
                    label: "Instagram",
                    icon: "users"
                  },
                  {
                    label: "Ads",
                    icon: "chart"
                  }
                ]
              }
            },
            {
              title: "Capture enquiry details",
              description: "Interested homeowners submit key project details like address, roof age, and urgency directly through custom lead forms.",
              ui: {
                kind: "ranked",
                variant: "bars",
                title: "Form fields",
                badge: "Inbound",
                rows: [
                  {
                    label: "Roof repair",
                    value: 0.85
                  },
                  {
                    label: "Full replace",
                    value: 0.65
                  },
                  {
                    label: "Inspection",
                    value: 0.4
                  }
                ]
              }
            },
            {
              title: "Filter and qualify leads",
              description: "We screen incoming inquiries against your criteria so you only speak with verified local property owners ready for estimates.",
              ui: {
                kind: "approve",
                variant: "checklist",
                title: "Lead criteria",
                badge: "Verified",
                tasks: [
                  "In service zone",
                  "Homeowner status",
                  "Active request"
                ],
                primary: "Qualify lead",
                secondary: "Review"
              }
            },
            {
              title: "Deliver leads instantly",
              description: "Every qualified prospect is routed directly to your team via phone and email so you can schedule estimates right away.",
              ui: {
                kind: "connect",
                variant: "flow",
                sources: [
                  {
                    label: "Email",
                    icon: "mail"
                  },
                  {
                    label: "Phone",
                    icon: "chat"
                  },
                  {
                    label: "Alerts",
                    icon: "bell"
                  }
                ]
              }
            },
            {
              title: "Optimize ad campaigns",
              description: "We continuously test imagery, copy, and audience targeting to lower cost per lead while increasing qualified appointment volume.",
              ui: {
                kind: "ranked",
                variant: "bars",
                title: "Campaign ROI",
                badge: "Weekly",
                rows: [
                  {
                    label: "Ad creative",
                    value: 0.9
                  },
                  {
                    label: "Targeting",
                    value: 0.75
                  },
                  {
                    label: "Cost per lead",
                    value: 0.5
                  }
                ]
              }
            },
            {
              title: "Deliver performance",
              description: "We hit at least 15 qualified roofing leads every month. If we fall short, we work without management fees until we do.",
              ui: {
                kind: "approve",
                variant: "card",
                title: "Monthly target",
                badge: "Guaranteed",
                lines: 3,
                primary: "Deliver 15+",
                secondary: "Active"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassSlider" data-webild-section-id="TestimonialGlassSlider-1" data-section="testimonial">
        <TestimonialGlassSlider
          label="Contractor Results"
          title="What roofing owners say about our campaigns"
          mutedTitle="about our campaigns"
          description="US contractors use our paid ad systems to keep their sales calendars filled with qualified roof replacement estimates."
          items={[
            {
              quote: "Lumli Digital replaced our unpredictable word-of-mouth leads with a steady stream of qualified homeowner calls every single week.",
              name: "Kevin Walsh",
              role: "Owner, Walsh Roofing",
              metric: "15+ leads / mo",
              imageSrc: "https://img.b2bpic.net/free-photo/bearded-builder-man-construction-uniform-safety-helmet-looking-camera-happy-excited-clenching-fist-smiling-cheerfully-standing-orange-background_141793-110671.jpg",
              imageAlt: "Bearded builder man in construction uniform and safety helmet looking at camera happy and excited clenching fist smiling cheerfully standing over orange background"
            },
            {
              quote: "We do not touch the ad accounts. They bring in qualified homeowners and we just send estimators out to win jobs.",
              name: "Molly Foster",
              role: "MD, Foster Roof Contracting",
              metric: "0 ad workload",
              imageSrc: "https://img.b2bpic.net/free-photo/young-builder-woman-construction-uniform-safety-helmet-happy-excited-standing-white-wall_141793-129213.jpg",
              imageAlt: "Young builder woman in construction uniform and safety helmet  happy and excited standing over white wall"
            },
            {
              quote: "Filtering by service area beforehand means our estimators stop wasting time driving out for invalid roofing leads.",
              name: "Jacob Patel",
              role: "Founder, Apex Roofing",
              metric: "100% targeted",
              imageSrc: "https://img.b2bpic.net/free-photo/young-entrepreneur-working-night_23-2148499679.jpg",
              imageAlt: "Young entrepreneur working at night"
            },
            {
              quote: "Their exclusive focus on roofing shows in the lead quality. The return on our ad spend has been consistent from month one.",
              name: "Rachel Reid",
              role: "Owner, Reid Roofing",
              metric: "High ad ROI",
              imageSrc: "https://img.b2bpic.net/free-photo/expressive-young-lady-posing-studio_176474-73545.jpg",
              imageAlt: "Expressive young lady posing in the studio"
            },
            {
              quote: "The performance guarantee made taking on paid advertising completely risk-free for our roofing business.",
              name: "Liam Okafor",
              role: "Ops Manager, Shield Roof",
              metric: "Guaranteed",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-man-wearing-waistcoat-with-laptop_1368-3229.jpg",
              imageAlt: "Happy man wearing waistcoat with laptop"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Clarifications"
          title="Everything you need to know about our leads"
          mutedTitle="about our leads"
          description="Clear answers on lead definitions, campaign management fees, performance guarantees, and ad budget setup."
          items={[
            {
              question: "What is a qualified lead?",
              answer: "A qualified lead is a genuine property owner located within your defined service territory who requests an estimate for relevant residential roofing work."
            },
            {
              question: "How does the performance guarantee work?",
              answer: "If we deliver under 15 qualified leads in a month, we waive our campaign management fee until we reach that 15-lead threshold for you."
            },
            {
              question: "Do I need a big ad budget?",
              answer: "We set your required ad spend prior to starting based on your service radius, target growth, and local market costs."
            },
            {
              question: "How do you handle the lead qualification?",
              answer: "We pre-screen prospects during the ad response process to confirm property ownership, location, and the specific roofing service needed."
            },
            {
              question: "How are leads delivered to our team?",
              answer: "Leads are delivered directly to your designated email or phone contact as soon as a homeowner submits an inquiry, allowing fast follow-up."
            },
            {
              question: "How quickly can campaigns launch?",
              answer: "Once onboarding is complete and target parameters are approved, custom Facebook and Instagram advertising campaigns typically launch within five business days."
            }
          ]}
          contactCard={{
            title: "Ready for more leads?",
            description: "Schedule an initial intake call to review your target territory and growth goals.",
            button: {
              text: "Book intake call",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/engineers-analyzing-data-digital-tablet_1098-21100.jpg",
            imageAlt: "Engineers analyzing data on digital tablet"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Start growing"
          title="Book your roofing consultation call"
          mutedTitle="consultation call"
          nameLabel="Full name"
          emailLabel="Work email"
          companyLabel="Roofing company"
          messageLabel="Your message"
          submitText="Book consultation"
          variant="reply"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-builder-man-construction-uniform-safety-helmet-calling-someone-with-hand-near-mouth-isolated-blue-wall_141793-15846.jpg",
              imageAlt: "Young builder man in construction uniform and safety helmet calling someone with hand near mouth over isolated blue wall",
              initials: "KW"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-engineer-charge-white-helmet-gear-looks-positive_114579-24428.jpg",
              imageAlt: "Female engineer in charge in white helmet and gear looks positive.",
              initials: "MF"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/front-close-view-smiling-young-builder-uniform-with-hard-hat-wearing-earplugs-making-stop-gesture-isolated-red-wall_140725-148211.jpg",
              imageAlt: "Front close view of smiling young builder in uniform with hard hat and wearing earplugs making stop gesture on isolated red wall",
              initials: "JP"
            }
          ]}
          note="Replies within 2 hours"
          successText="Consultation request sent!"
          sendingText="Sending request..."
          errorText="Submission failed. Try again."
          placeholders={{
            name: "Kevin Walsh",
            company: "Apex Roofing LLC",
            message: "Share your service areas and ad budget."
          }}
        />
      </div>
    </>
  );
}
