import SolutionsTemplate from "../../../../components/solution_template/solutions_template";
import ICTConsultancyHero from "../../../../assets/solutions/smarthome-hero.webp";
import ICTConsultancyFooter from "../../../../assets/solutions/smarthome-footer.webp";


const CHALLENGES = [
  "Manual control of home systems and appliances",
  "Limited security and real-time monitoring at home",
  "High energy consumption and inefficient usage",
  "Lack of centralized control over devices and systems",
  "Difficulty integrating multiple smart devices",
];

const DELIVERABLES = [
  {
    title: "Smart Home Design and Planning",
    desc: "Develop customized automation solutions based on user needs.",
  },
  {
    title: "Device Integration and Automation Setup",
    desc: "Connect and configure smart lighting, appliances, and systems.",
  },
  {
    title: "Security and Surveillance Integration",
    desc: "Integrate smart locks, cameras, and alarms for enhanced safety.",
  },
  {
    title: "Mobile and Remote Control Systems",
    desc: "Enable control and monitoring via mobile applications.",
  },
  {
    title: "Energy Management and Optimization",
    desc: "Automate systems to reduce energy consumption and costs.",
  },
  {
    title: "Maintenance and Support Services",
    desc: "Provide ongoing updates, troubleshooting, and system improvements.",
  },
];

export default function SMARTHome() {
  return (
    <SolutionsTemplate
      // Hero
      heroBgImage={ICTConsultancyHero}
      category="ICT Consultancy (PBOOT)"
      heroTitle="Smart Home Automation"
      heroDescription="MATEKK integrates smart lighting, appliances, locks, cameras, and connected systems for remote control, improved energy management, and ongoing support."
      // Building section
      buildingTitle="Intelligent, Connected, and Convenient"
      buildingTitleHighlight="Living Solutions"
      buildingDescription="Our smart home services integrate IoT devices and automation systems to give you control over lighting, security, appliances, and home environments from a single platform. MATEKK creates connected spaces that improve convenience, safety, and energy use."
      // Challenges section
      challengesHighlight="Challenges Addressed"
      challengesSuffix="by This Service"
      challenges={CHALLENGES}
      // Deliverables section
      deliverablesHighlight="Deliverables"
      deliverables={DELIVERABLES}
      // Footer banner
      footerBgImage={ICTConsultancyFooter}
      footerTitle="Contact Us Today To"
      footerHighlightText="Request a Consultation"
      footerDescription="Discuss smart-home automation for lighting, security, appliances, and energy management with MATEKK. Contact us to request a consultation."
    >
    </SolutionsTemplate>
  );
}