// ==================== IMPORTS - UPDATE FOR EACH COURSE ====================
// Change these imports based on the specific course
import { Link } from "react-router-dom";
import Button from "../../../../components/ui/button";
import { FaCircleCheck } from "react-icons/fa6";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";

// COURSE-SPECIFIC ASSETS - Replace these for different courses
import ccnaBadge from "../../../../assets/CCNA.png"; // Course badge image
import ccnaHero from "../../../../assets/CCNAHeroImageAutomation.webp"; // Hero banner background
import ccnaFooter from "../../../../assets/CCNAFooterImageAutomation.webp"; // Footer banner background
import MealIcon from "../../../../assets/Meal.svg";
import ReviewIcon from "../../../../assets/Review.svg";
import InstitutionalIcon from "../../../../assets/InsitutionalAccount.svg";
import WorkstationIcon from "../../../../assets/Workstation.svg";
import MedalIcon from "../../../../assets/Medal.svg";
import CourseModules from "../../../../components/training/courseModules";
import TestimonialCard from "../../../../components/cards/TestimonialCard";
import { testimonials } from "../../../../components/data/testimonials";
import TrainingTemplateFooter from "../../../../components/section/TrainingTemplateFooter";
import TrainingHeroBanner from "../../../../components/section/TrainingHeroBanner";

const recentCcnaTestimonials = testimonials
  .filter(({ course }) => course.startsWith("CCNA Passer"))
  .slice(0, 3);

// ==================== COMPONENT NAME - CHANGE FOR EACH COURSE ====================
export default function CCNA() {
  // ==================== COURSE MODULES - UPDATE CONTENT FOR EACH COURSE ====================
  const modules = [
    {
      title: "1.0 Network Infrastructure and Connectivity",
      items: [
        "1.1 Diagnose interface and cable (copper and fiber) issues such as collisions, errors, mismatched duplex, speed, distance, interface, signal levels, pin out, and cable types",
        "1.2 Describe the role and function of hypervisors, virtual machines, and containers",
        "1.3 Troubleshoot IPv4 address configuration, assignment, and subnetting (public and private)",
        "1.4 Troubleshoot IPv6 address configuration, assignment, and prefix sizing (unicast and modified EUI 64)",
        {
          subTitle: "1.5 Describe wireless principles",
          items: [
            "1.5.a Band and channel selection",
            "1.5.b RF characteristics",
            "1.5.c Security protocols",
            "1.5.d Cause of interference",
          ],
        },
        "1.6 Troubleshoot wired and wireless client connectivity (IP configuration, network reachability, and wireless security parameters on Windows, MacOS, and Linux)",
        "1.7 Troubleshoot DHCPv4 client, server, and relay on IOS devices",
      ],
    },
    {
      title: "2.0 Switching and Network Access",
      items: [
        {
          subTitle:
            "2.1 Configure network infrastructure connectivity (switch-to-switch and switch-to-router)",
          items: [
            "2.1.a Layer 2/Layer 3 physical interfaces",
            "2.1.b Layer 2 802.1Q trunk interfaces",
            "2.1.c Layer 2/Layer 3 LACP port-channel/EtherChannel",
            "2.1.d Switch virtual interface (SVI)",
          ],
        },
        {
          subTitle:
            "2.2 Configure Layer 2 switch port attributes for edge-host connectivity (VLAN, PoE, port channel, and LACP)",
          items: [
            "2.2.a Desktop, printer, and IOT appliances",
            "2.2.b Wireless access points (standalone and controller based)",
            "2.2.c Voice over IP phone",
            "2.2.d Virtualized hosts",
            "2.2.e Network appliances",
          ],
        },
        "2.3 Validate the accuracy of network documentation using CDP and LLDP",
        "2.4 Troubleshoot basic Layer 2/Layer 3 connectivity and device operations using show commands (including show logs), ping, extended ping, trace route, and packet capture output",
        {
          subTitle:
            "2.5 Configure operations of the Rapid Per VLAN Spanning Tree Protocol (Rapid PVST+)",
          items: [
            "2.5.a Root port, root bridge (primary/secondary), and other port names",
            "2.5.b Port states and roles",
            "2.5.c PortFast",
            "2.5.d Root guard, loop guard, and BPDU guard",
          ],
        },
      ],
    },
    {
      title: "3.0 IP Routing",
      items: [
        "3.1 Interpret a routing table to identify the next hop for a packet (routing protocol, prefix/mask, administrative distance, metric, and default route)",
        {
          subTitle: "3.2 Troubleshoot IPv4 and IPv6 static routing",
          items: [
            "3.2.a Default route",
            "3.2.b Network route",
            "3.2.c Host route",
            "3.2.d Floating static",
          ],
        },
        {
          subTitle:
            "3.3 Configure single area OSPFv2 for IPv4 and OSPFv3 for IPv6",
          items: [
            "3.3.a Neighbor adjacencies (excluding authentication)",
            "3.3.b Point-to-point",
            "3.3.c Broadcast (DR/BDR selection)",
            "3.3.d Router ID",
          ],
        },
        "3.4 Interpret the operational status of First Hop Redundancy Protocols (HSRP and VRRP)",
      ],
    },
    {
      title: "4.0 Network Services and Security",
      items: [
        "4.1 Configure network devices with local usernames and as an AAA client (TACACS+ and RADIUS) for management",
        "4.2 Manage device configuration and software files using secure file transfer operations with SFTP/SCP",
        "4.3 Configure NAT/PAT on IOS XE routers",
        "4.4 Diagnose issues with DNS records (A, AAAA, CNAME, MX, NS, and PTR) to support host, web application, and mail server access by name",
        "4.5 Describe IPsec remote access and site-to-site VPNs (protocols and transport modes)",
        "4.6 Configure IPv4 access control lists (standard, extended, numbered, and named ACLs)",
        {
          subTitle: "4.7 Configure Layer 2 security features",
          items: [
            "4.7.a DHCP snooping",
            "4.7.b Dynamic ARP inspection",
            "4.7.c Storm control",
            "4.7.d RA guard",
            "4.7.e Port security",
          ],
        },
      ],
    },
    {
      title: "5.0 AI, and Network Operations and Management",
      items: [
        "5.1 Describe the role of agentic AI in network operations",
        "5.2 Select a prompt to send to a generative AI system to support network operations considering prompt components such as data classification, output format, persona, and instructions",
        "5.3 Describe network management approaches (device-based, cloud-based, controller-based, automation-based, and infrastructure as code)",
        "5.4 Describe the function of SNMP in network operations",
        "5.5 Use configuration management mechanisms such as Ansible to execute commands",
        "5.6 Interpret syslog message content, severity levels, and facilities",
      ],
    },
  ];

  return (
    <main className="flex flex-col h-full mx-[2.063rem] md:mx-16 xl:mx-[7.438rem] scroll-mt-18 space-y-10">
      {/* ==================== HERO BANNER ====================*/}
      <TrainingHeroBanner
        bgImage={ccnaHero}
        category="CISCO"
        title="CCNA Certification Training in the Philippines"
        description="Instructor-led preparation for the Cisco CCNA 200-301 v2.0 exam, with hands-on practice using real Cisco equipment in Marikina and a separate online training option."
      />

      <section aria-label="CCNA course at a glance" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Certification", "Cisco CCNA 200-301 v2.0"],
          ["Duration", "7 training days"],
          ["Schedule", "Saturday-Sunday, 10:00 AM-6:00 PM"],
          ["Training format", "Face-to-face in Marikina or online"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-[#d8e4f4] bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#71819b]">{label}</p>
            <p className="mt-1 font-semibold text-[#071126]">{value}</p>
          </div>
        ))}
      </section>

      {/* ==================== CONTENT SECTION - Training Informations/Content ==================== */}
      <div className="flex flex-col lg:flex-row justify-start items-start lg:items-stretch gap-6 lg:gap-8" id="services">
        {/* ==================== LEFT SIDE: Contents/Information ==================== */}
        <div className="flex flex-col gap-8">
          {/* ==================== ABOUT SECTION ==================== */}
          <section className="flex flex-col gap-y-3">
            {/* About Section - Title */}
            <h3>
              About This <span className="text-[#1775EE]">Course</span>
            </h3>
            {/* About Section - Description */}
            {/* CHANGE: Course description paragraphs */}
            <p>
              This course is designed to help learners prepare for the updated CCNA 200-301 
              v2.0 certification exam through instructor-led training, with face-to-face and online options. The program
              includes guided instruction and targeted learning activities that reinforce key networking, 
              security, AI, and network operations concepts tested in the exam.
            </p>
            <p>
              The training covers essential topics related to IP routing, switching 
              and network access, network services and security, network infrastructure 
              and connectivity, AI, and network operations, with a focus on practical 
              hands-on skills and exam readiness.
            </p>
          </section>

          <section className="flex flex-col gap-y-3 rounded-2xl bg-[#EBF5FD] p-6" aria-labelledby="ccna-local-training">
            <h3 id="ccna-local-training">CCNA Training in Marikina, Near Cainta and Rizal</h3>
            <p>
              Looking for CCNA certification training in the Philippines? MATEKK Cybercore Academy offers instructor-led
              preparation for the CCNA 200-301 v2.0 exam, with face-to-face training and hands-on practice using real Cisco equipment
              at 10B Kalantiao Street, Barangay Calumpang, Marikina, Metro Manila. An online training option is also available.
              The location is convenient for learners from Marikina, Cainta, Rizal, and nearby Metro Manila.
            </p>
            <p>
              Training covers network fundamentals, switching and network access, IP connectivity and services, security, automation,
              and network operations, with guided instruction and hands-on practice. We are open Saturday and Sunday, generally from
              10 a.m. to 6 p.m.; scheduled activities may run until 8 p.m. Contact us for the next batch, exact schedule, training format,
              and current fees.
            </p>
            <Link
              to="/"
              state={{ scrollTo: "contact" }}
              className="w-fit rounded-full bg-[#1775EE] px-5 py-3 text-white transition hover:bg-[#0062E0]"
            >
              Request the current CCNA schedule and fees
            </Link>
          </section>

          {/* ==================== WHAT YOU WILL LEARN ====================*/}
          <section className="flex flex-col gap-y-5">
            {/* What You Will Learn Section - Title */}
            <h3>
              What You Will <span className="text-[#1775EE]">Learn</span>
            </h3>

            {/* What You Will Learn Section - List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="flex items-center gap-2.5">
                <FaCircleCheck className="text-[#1775EE] shrink-0 w-6 h-6" />
                <p>Network Fundamentals Concepts</p>
              </div>
              <div className="flex items-center gap-2.5">
                <FaCircleCheck className="text-[#1775EE] shrink-0 w-6 h-6" />
                <p>IP Connectivity Principles</p>
              </div>
              <div className="flex items-center gap-2.5">
                <FaCircleCheck className="text-[#1775EE] shrink-0 w-6 h-6" />
                <p>Network Security Basics</p>
              </div>
              <p className="flex items-center gap-2.5">
                <FaCircleCheck className="text-[#1775EE] shrink-0 w-6 h-6" />
                <span>Automation and Programmability Fundamentals</span>
              </p>
            </div>
          </section>

          {/* ==================== COURSE CONTENT ==================== */}
          <section className="flex flex-col gap-y-5">
            {/* Course Content - Title */}
            <h3>
              Course <span className="text-[#1775EE]">Content</span>
            </h3>

            {/* Course Content - List */}
            <CourseModules modules={modules} />
          </section>

          {/* ==================== PRACTICE LAB ==================== */}
          <section className="flex flex-col gap-y-4 p-6 rounded-2xl bg-[#EBF5FD]">
            <h3>
              Practice <span className="text-[#1775EE]">Online</span>
            </h3>
            <p>
              Try a free hands-on lab in your browser: configure a Cisco router step by step
              using real IOS commands, or download Cisco Packet Tracer for full network simulations.
            </p>
            <p className="text-sm text-gray-600">Sign in or create a free account to open the practice lab.</p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/training/cisco/ccna/practice-lab"
                className="w-fit rounded-full bg-[#1775EE] text-white px-5 py-3 md:py-2 hover:bg-[#0062E0] transition shadow-lg"
              >
                Try the Practice Lab
              </Link>
              <a
                href="https://www.netacad.com/resources/lab-downloads"
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit rounded-full border border-[#1775EE] text-[#1775EE] px-5 py-3 md:py-2 hover:bg-[#1775EE] hover:text-white transition"
              >
                Download Packet Tracer
              </a>
            </div>
          </section>
        </div>

        {/* ==================== RIGHT SIDEBAR: Contents/Information ==================== */}
        <aside className="aside_contents">
          {/* ==================== CERT BADGE ====================*/}
          <div className="p-6 rounded-2xl bg-[#EBF5FD] flex items-center justify-center h-64">
            {/* Cert Badge - Change/Update Image */}
            <img
              src={ccnaBadge}
              alt="Cisco CCNA certification badge"
              className="w-55 h-55 lg:w-100 lg:h-100 object-contain"
            />
          </div>

          {/* ==================== JOB OPPORTUNITIES ====================*/}
          <div className="p-6 rounded-2xl bg-[#EBF5FD] flex flex-col gap-2">
            {/* Job Opportunities - Title */}
            <h5 className="text-[#1775EE] ">Job Opportunities</h5>
            {/* Job Opportunities - List */}
            {[
              "Network Engineer",
              "Network Administrator",
              "IT Support Specialist",
              "Junior Network Administrator",
            ].map((job) => (
              <p key={job} className="flex gap-2 justify-left items-center">
                <IoIosCheckmarkCircleOutline className="text-[#1775EE] shrink-0 w-6 h-6 mt-0.5" />
                <span>{job}</span>
              </p>
            ))}
          </div>

          {/* ==================== TARGET LEARNERS ====================*/}
          <div className="p-6 rounded-2xl bg-[#EBF5FD] flex flex-col gap-2">
            {/* Target Learners - Title */}
            <h5 className="text-[#1775EE] ">Target Learners</h5>
            {/* Target Learners - List */}
            {[
              "Entry-level IT Professionals",
              "Career Shifters", 
              "Recent IT/CS/Engineering Graduates",
              "Ongoing Students",
            ].map((job) => (
              <p key={job} className="flex gap-2 justify-left items-center">
                <IoIosCheckmarkCircleOutline className="text-[#1775EE] shrink-0 w-6 h-6 mt-0.5" />
                <span>{job}</span>
              </p>
            ))}
          </div>

          {/* ==================== SCHEDULE ====================*/}
          <div className="p-6 rounded-2xl bg-[#EBF5FD] flex flex-col gap-2">
            {/* Schedule - Title */}
            <h5 className="text-[#1775EE] ">Schedule</h5>
            {/* Schedule - List */}
            <div className="flex flex-col gap-2 ">
              <div className="flex justify-start gap-2">
                <p>Modality:</p>
                <p>Face to Face/Online</p>
              </div>
              <div className="flex justify-start gap-2">
                <p>Duration:</p>
                <p>7 Days</p>
              </div>
              <div className="flex justify-start gap-2">
                <p>Days:</p>
                <p>Saturday-Sunday</p>
              </div>
              <div className="flex justify-start gap-2">
                <span>Time:</span>
                <span>10:00 AM – 6:00 PM; scheduled activities may extend to 8:00 PM</span>
              </div>
            </div>
          </div>

          {/* ==================== INCLUSIONS ====================*/}
          <div className="p-6 rounded-2xl bg-[#EBF5FD] flex flex-col gap-2">
            {/* Inlcusions - Title */}
            <h5 className="text-[#1775EE]">Inclusions</h5>

            {/* Inclusions - List */}
            <div className="inclusions">
              <span className="inclusions_icons">
                <img src={MealIcon} alt="Meal" className="w-4 h-4" />
              </span>
              <p>Lunch & snacks (onsite)</p>
            </div>

            <div className="inclusions">
              <span className="inclusions_icons">
                <img src={ReviewIcon} alt="Review" className="w-4 h-4" />
              </span>
              <p>Reviewers & exercises</p>
            </div>

            <div className="inclusions">
              <span className="inclusions_icons">
                <img
                  src={InstitutionalIcon}
                  alt="Institutional Account"
                  className="w-4 h-4"
                />
              </span>
              <p>Institutional Account</p>
            </div>

            <div className="inclusions">
              <span className="inclusions_icons">
                <img
                  src={WorkstationIcon}
                  alt="Workstation"
                  className="w-4 h-4"
                />
              </span>
              <p>Workstation per student</p>
            </div>

            <div className="inclusions">
              <span className="inclusions_icons">
                <img src={MedalIcon} alt="Medal" className="w-4 h-4" />
              </span>
              <p>Certificate of Completion</p>
            </div>

            {/* CHANGE: Download link text and URL */}
            <a
              href="https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf"
              target="_blank"
              className="font-medium underline mt-2"
            >
              Download the CCNA Exam Topics Here
            </a>
          </div>
        </aside>
      </div>

      <section className="flex flex-col gap-5" aria-labelledby="ccna-student-feedback">
        <div>
          <h3 id="ccna-student-feedback">Hear from CCNA Passers</h3>
          <p className="mt-2 text-gray-600">These selected testimonials link to the learners' original posts.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {recentCcnaTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-5" aria-labelledby="ccna-training-faq">
        <h3 id="ccna-training-faq">CCNA Training FAQs</h3>
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-[#d8e4f4] bg-white p-5">
            <h4 className="mb-2 font-semibold">Where is the in-person CCNA training held?</h4>
            <p>
              Training is held at 10B Kalantiao Street, Barangay Calumpang, Marikina, Metro Manila. The academy is near Cainta and
              serves learners from Rizal and nearby Metro Manila. An online training option is also available.
            </p>
          </article>
          <article className="rounded-2xl border border-[#d8e4f4] bg-white p-5">
            <h4 className="mb-2 font-semibold">What does the Cisco CCNA 200-301 v2.0 course cover?</h4>
            <p>
              The course follows the CCNA exam topics, including network fundamentals, network access, IP connectivity, network
              services, security, automation, and network operations. The page also links to a free browser-based router practice lab.
            </p>
          </article>
          <article className="rounded-2xl border border-[#d8e4f4] bg-white p-5">
            <h4 className="mb-2 font-semibold">Is this CCNA course suitable for beginners?</h4>
            <p>
              The course starts with networking fundamentals and is intended for entry-level IT professionals, career shifters,
              recent IT, computer science, and engineering graduates, and students. Contact us if you are new to networking so
              we can help confirm whether the course is a good starting point.
            </p>
          </article>
          <article className="rounded-2xl border border-[#d8e4f4] bg-white p-5">
            <h4 className="mb-2 font-semibold">How long is the CCNA training?</h4>
            <p>
              The current program runs for 7 training days. Sessions are generally on Saturday and Sunday from 10:00 AM to 6:00 PM;
              request the current batch schedule because dates and activities can vary.
            </p>
          </article>
          <article className="rounded-2xl border border-[#d8e4f4] bg-white p-5 md:col-span-2">
            <h4 className="mb-2 font-semibold">How can I get the next batch schedule and course fees?</h4>
            <p>
              Batch dates and fees can vary. Contact MATEKK Cybercore Academy for the current CCNA schedule, training format, and fees
              before enrolling.
            </p>
          </article>
        </div>
      </section>

      {/* ==================== CALL TO ACTION BANNER - UPDATE IMAGE ====================*/}
      <TrainingTemplateFooter
        bgImage={ccnaFooter} // CHANGE: Update background image for the footer banner
        bgPosition="90%"
        description="Advance your networking career and prepare for the CCNA 200-301 v2.0 certification exam."
      />
    </main>
  );
}
