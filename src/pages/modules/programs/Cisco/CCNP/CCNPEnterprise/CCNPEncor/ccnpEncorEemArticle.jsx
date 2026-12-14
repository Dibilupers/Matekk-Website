import { ArrowLeft, BookOpen, Check, Network, ShieldAlert, Terminal } from "lucide-react";
import { Link } from "react-router-dom";

function CodeBlock({ label, children }) {
	return (
		<div className="overflow-hidden rounded-2xl border border-[#1e3555] bg-[#071126]">
			<p className="border-b border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#a9c5e8]">{label}</p>
			<pre className="overflow-x-auto p-5 text-xs leading-6 text-[#e5efff] sm:text-sm"><code>{children}</code></pre>
		</div>
	);
}

function InfoCard({ title, children }) {
	return (
		<div className="rounded-2xl border border-[#d6e5e7] bg-[#f7fafa] p-5">
			<h3 className="font-bold text-[#071126]">{title}</h3>
			<p className="mt-2 text-sm leading-6">{children}</p>
		</div>
	);
}

function Figure({ children, caption }) {
	return (
		<figure className="overflow-hidden rounded-2xl border border-[#d6e5e7] bg-white">
			{children}
			<figcaption className="border-t border-[#e4ecec] px-4 py-3 text-sm leading-6 text-[#66738d] sm:px-5">{caption}</figcaption>
		</figure>
	);
}

function EemLifecycleDiagram() {
	return (
		<Figure caption="Figure 1: An EEM detector observes an event, then the matching applet runs its configured actions.">
			<svg viewBox="0 0 1000 360" role="img" aria-labelledby="eem-lifecycle-title" className="h-auto w-full">
				<title id="eem-lifecycle-title">EEM event detector triggers a policy applet and automated actions</title>
				<defs>
					<marker id="eem-lifecycle-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
						<path d="M0 0L10 5L0 10Z" fill="#2872dc" />
					</marker>
				</defs>
				<rect x="12" y="12" width="976" height="336" rx="24" fill="#f7faff" stroke="#d6e5e7" strokeWidth="2" />
				<text x="500" y="54" textAnchor="middle" fill="#172642" fontSize="21" fontWeight="700">Embedded Event Manager · Event → Applet → Action</text>

				<rect x="45" y="101" width="260" height="178" rx="18" fill="#eaf4ff" stroke="#79a9dc" strokeWidth="2" />
				<text x="175" y="134" textAnchor="middle" fill="#164b88" fontSize="17" fontWeight="700">Event detector</text>
				<text x="175" y="171" textAnchor="middle" fill="#526584" fontSize="14">CLI · Syslog · SNMP</text>
				<text x="175" y="199" textAnchor="middle" fill="#526584" fontSize="14">Timer · IP SLA · NetFlow</text>
				<text x="175" y="240" textAnchor="middle" fill="#164b88" fontSize="13">Matches configured condition</text>

				<rect x="370" y="101" width="260" height="178" rx="18" fill="#fff6df" stroke="#e2c36d" strokeWidth="2" />
				<text x="500" y="134" textAnchor="middle" fill="#805800" fontSize="17" fontWeight="700">EEM applet</text>
				<text x="500" y="172" textAnchor="middle" fill="#526584" fontSize="14">Named policy</text>
				<text x="500" y="200" textAnchor="middle" fill="#526584" fontSize="14">Optional event criteria</text>
				<text x="500" y="240" textAnchor="middle" fill="#805800" fontSize="13">Runs ordered actions</text>

				<rect x="695" y="101" width="260" height="178" rx="18" fill="#e9f8f0" stroke="#83c8a4" strokeWidth="2" />
				<text x="825" y="134" textAnchor="middle" fill="#17623d" fontSize="17" fontWeight="700">Automated action</text>
				<text x="825" y="172" textAnchor="middle" fill="#526584" fontSize="14">CLI · Syslog · Email</text>
				<text x="825" y="200" textAnchor="middle" fill="#526584" fontSize="14">SNMP · Variables</text>
				<text x="825" y="240" textAnchor="middle" fill="#17623d" fontSize="13">Responds on the device</text>

				<line x1="315" y1="190" x2="358" y2="190" stroke="#2872dc" strokeWidth="4" markerEnd="url(#eem-lifecycle-arrow)" />
				<line x1="640" y1="190" x2="683" y2="190" stroke="#2872dc" strokeWidth="4" markerEnd="url(#eem-lifecycle-arrow)" />
				<text x="500" y="318" textAnchor="middle" fill="#71819b" fontSize="13">Each applet pairs an event condition with one or more actions.</text>
			</svg>
		</Figure>
	);
}

function CliPatternDiagram() {
	return (
		<Figure caption="Figure 2: Anchor a CLI pattern to match the exact command and use mode exec to limit it to EXEC mode.">
			<svg viewBox="0 0 1000 320" role="img" aria-labelledby="eem-regex-title" className="h-auto w-full">
				<title id="eem-regex-title">Exact EEM CLI pattern matching for a custom show command</title>
				<rect x="12" y="12" width="976" height="296" rx="24" fill="#f7faff" stroke="#d6e5e7" strokeWidth="2" />
				<text x="500" y="52" textAnchor="middle" fill="#172642" fontSize="20" fontWeight="700">Exact CLI Pattern Matching</text>
				<rect x="45" y="94" width="245" height="132" rx="16" fill="#071126" />
				<text x="70" y="131" fill="#a9c5e8" fontSize="13" fontWeight="700">Router EXEC</text>
				<text x="70" y="172" fill="#e5efff" fontSize="16" fontFamily="monospace">Router# show lab welcome</text>
				<text x="70" y="204" fill="#9ad7b4" fontSize="13" fontFamily="monospace">[Enter]</text>

				<line x1="298" y1="160" x2="360" y2="160" stroke="#2872dc" strokeWidth="4" />
				<path d="M360 150l18 10-18 10" fill="none" stroke="#2872dc" strokeWidth="4" strokeLinejoin="round" />

				<rect x="388" y="94" width="248" height="132" rx="16" fill="#fff6df" stroke="#e2c36d" strokeWidth="2" />
				<text x="512" y="132" textAnchor="middle" fill="#805800" fontSize="14" fontWeight="700">EEM event condition</text>
				<text x="512" y="171" textAnchor="middle" fill="#172642" fontSize="17" fontFamily="monospace">^show lab welcome$</text>
				<text x="512" y="200" textAnchor="middle" fill="#526584" fontSize="13">mode exec · enter</text>

				<line x1="644" y1="160" x2="706" y2="160" stroke="#2872dc" strokeWidth="4" />
				<path d="M706 150l18 10-18 10" fill="none" stroke="#2872dc" strokeWidth="4" strokeLinejoin="round" />

				<rect x="735" y="94" width="220" height="132" rx="16" fill="#e9f8f0" stroke="#83c8a4" strokeWidth="2" />
				<text x="845" y="132" textAnchor="middle" fill="#17623d" fontSize="14" fontWeight="700">Applet action</text>
				<text x="845" y="171" textAnchor="middle" fill="#172642" fontSize="13" fontFamily="monospace">puts "Welcome!"</text>
				<text x="845" y="200" textAnchor="middle" fill="#526584" fontSize="13">Writes to active terminal</text>

				<text x="500" y="270" textAnchor="middle" fill="#71819b" fontSize="13">Without ^ and $, a partial match can trigger on a longer command containing the same text.</text>
			</svg>
		</Figure>
	);
}

function SyncBlockingDiagram() {
	return (
		<Figure caption="Figure 3: With synchronous interception, EEM can set the command exit status before the original CLI command executes.">
			<svg viewBox="0 0 1000 330" role="img" aria-labelledby="eem-sync-title" className="h-auto w-full">
				<title id="eem-sync-title">Synchronous EEM event blocks or permits a CLI command</title>
				<defs>
					<marker id="eem-sync-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
						<path d="M0 0L10 5L0 10Z" fill="#2872dc" />
					</marker>
				</defs>
				<rect x="12" y="12" width="976" height="306" rx="24" fill="#f7faff" stroke="#d6e5e7" strokeWidth="2" />
				<text x="500" y="51" textAnchor="middle" fill="#172642" fontSize="20" fontWeight="700">Synchronous CLI Policy · Gate the Command</text>
				<rect x="42" y="105" width="220" height="116" rx="16" fill="#eaf4ff" stroke="#79a9dc" strokeWidth="2" />
				<text x="152" y="145" textAnchor="middle" fill="#164b88" fontSize="15" fontWeight="700">CLI command</text>
				<text x="152" y="181" textAnchor="middle" fill="#172642" fontSize="15" fontFamily="monospace">show processes</text>

				<line x1="266" y1="164" x2="335" y2="164" stroke="#2872dc" strokeWidth="4" markerEnd="url(#eem-sync-arrow)" />
				<rect x="345" y="105" width="290" height="116" rx="16" fill="#fff6df" stroke="#e2c36d" strokeWidth="2" />
				<text x="490" y="145" textAnchor="middle" fill="#805800" fontSize="15" fontWeight="700">EEM runs first</text>
				<text x="490" y="178" textAnchor="middle" fill="#172642" fontSize="14" fontFamily="monospace">sync yes · _exit_status</text>

				<line x1="639" y1="164" x2="706" y2="164" stroke="#2872dc" strokeWidth="4" markerEnd="url(#eem-sync-arrow)" />
				<rect x="715" y="90" width="240" height="61" rx="14" fill="#fff0ef" stroke="#e2a8a2" strokeWidth="2" />
				<text x="835" y="128" textAnchor="middle" fill="#9e3730" fontSize="15" fontWeight="700">0 → block command</text>
				<rect x="715" y="177" width="240" height="61" rx="14" fill="#e9f8f0" stroke="#83c8a4" strokeWidth="2" />
				<text x="835" y="215" textAnchor="middle" fill="#17623d" fontSize="15" fontWeight="700">1 → allow command</text>
				<text x="500" y="278" textAnchor="middle" fill="#71819b" fontSize="13">Use only for an intentional, documented policy; verify patterns carefully in a lab first.</text>
			</svg>
		</Figure>
	);
}

function IpSlaDiagram() {
	return (
		<Figure caption="Figure 4: R1 tracks IP SLA reachability to R2 and runs an EEM applet when the tracked state changes to down.">
			<svg viewBox="0 0 1000 350" role="img" aria-labelledby="eem-ip-sla-title" className="h-auto w-full">
				<defs>
					<marker id="eem-sla-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
						<path d="M0 0L10 5L0 10Z" fill="#2872dc" />
					</marker>
				</defs>
				<rect x="12" y="12" width="976" height="326" rx="24" fill="#f7faff" stroke="#d6e5e7" strokeWidth="2" />
				<text x="500" y="52" textAnchor="middle" fill="#172642" fontSize="20" fontWeight="700">IP SLA Reachability Monitor and EEM Alert</text>
				<rect x="55" y="98" width="270" height="130" rx="18" fill="#eaf4ff" stroke="#79a9dc" strokeWidth="2" />
				<text x="190" y="135" textAnchor="middle" fill="#164b88" fontSize="17" fontWeight="700">R1 · 192.168.1.1</text>
				<text x="190" y="170" textAnchor="middle" fill="#526584" fontSize="14">IP SLA 10 sends ICMP echo</text>
				<text x="190" y="198" textAnchor="middle" fill="#526584" fontSize="14">Track 10 watches reachability</text>

				<line x1="330" y1="163" x2="660" y2="163" stroke="#2872dc" strokeWidth="4" markerEnd="url(#eem-sla-arrow)" />
				<text x="495" y="144" textAnchor="middle" fill="#2853a0" fontSize="13" fontWeight="700">ICMP probe · 192.168.1.2</text>

				<rect x="675" y="98" width="270" height="130" rx="18" fill="#e9f8f0" stroke="#83c8a4" strokeWidth="2" />
				<text x="810" y="135" textAnchor="middle" fill="#17623d" fontSize="17" fontWeight="700">R2 · 192.168.1.2</text>
				<text x="810" y="170" textAnchor="middle" fill="#526584" fontSize="14">Reachable while interface is up</text>
				<text x="810" y="198" textAnchor="middle" fill="#526584" fontSize="14">Shutdown simulates failure</text>

				<path d="M190 238v48h620v-48" fill="none" stroke="#bd7900" strokeWidth="3" />
				<rect x="300" y="264" width="400" height="46" rx="13" fill="#fff6df" />
				<text x="500" y="293" textAnchor="middle" fill="#805800" fontSize="14" fontWeight="700">Track down → EEM syslog alert on R1</text>
			</svg>
		</Figure>
	);
}

export default function CCNPEncorEemArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Embedded Event Manager (EEM)</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 6.3 Automation
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Embedded Event Manager (EEM)</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Build event-driven applets on Cisco IOS to react to CLI commands, run manual policies,
						control synchronous commands, and monitor reachability with IP SLA.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="eem-fundamentals-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Network size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Event-driven automation</p>
								<h2 id="eem-fundamentals-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">How an EEM applet works</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							Cisco Embedded Event Manager (EEM) lets a device run a small policy when a defined
							condition occurs. Think of it as “when this event happens, perform these actions.”
							An applet has a name, an event detector or manual trigger, and one or more ordered actions.
						</p>
						<EemLifecycleDiagram />
						<div className="mt-5 grid gap-4 sm:grid-cols-3">
							<InfoCard title="Event">Defines what the policy monitors and the condition that starts it. Some applets use <code>event none</code> and wait for a manual run.</InfoCard>
							<InfoCard title="Action">Defines what EEM does after a trigger, such as issuing a CLI command, writing to a terminal, or generating a syslog message.</InfoCard>
							<InfoCard title="Set">Assigns a value to an EEM applet variable. The synchronous CLI example uses <code>_exit_status</code> to control the original command.</InfoCard>
						</div>
						<div className="mt-5">
							<CodeBlock label="Applet structure">{`event manager applet APPLET_NAME
 event <detector-and-condition>
 action 1 <action-command>
 action 2 <action-command>`}</CodeBlock>
						</div>
						<p className="mt-4 text-sm leading-6">These examples target IOS behavior documented for IOS 15.4(1)T. EEM detectors and keywords can vary by platform and software release; confirm support on the device before deployment.</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="eem-cli-pattern-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Terminal size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · CLI event detector</p>
								<h2 id="eem-cli-pattern-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Match a custom EXEC command</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							The <code>event cli pattern</code> detector watches CLI input. The <code>enter</code>
							keyword triggers after the user presses Enter. Add <code>mode exec</code> to limit the
							match to EXEC mode. Regular-expression anchors <code>^</code> and <code>$</code> make
							the policy match the whole command instead of a matching substring.
						</p>
						<CliPatternDiagram />
						<div className="mt-5 grid gap-4 lg:grid-cols-2">
							<CodeBlock label="Exact match in EXEC mode">{`event manager applet LAB-WELCOME
 event cli pattern "^show lab welcome$" mode exec enter
 action 1 puts "Welcome to the EEM lab!"`}</CodeBlock>
							<div className="space-y-4">
								<InfoCard title="Why anchor the expression?">A loose pattern can match text embedded in a longer command. Use the start and end anchors when only the exact command should trigger the applet.</InfoCard>
								<InfoCard title="Verify registration">Use <code>show event manager policy registered</code> to check that the policy is registered. Then issue the exact command from EXEC mode and confirm the message appears in the active terminal.</InfoCard>
							</div>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="eem-manual-trigger-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Manual trigger</p>
							<h2 id="eem-manual-trigger-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Run an applet on demand with <code>event none</code></h2>
						</div>
						<p className="mb-5 text-base leading-7">
							Use <code>event none</code> when an applet should not start automatically. An operator can
							run it explicitly with <code>event manager run</code>. A syslog action records the test
							or operation on the device; forwarding it to a remote server also requires syslog
							destination configuration.
						</p>
						<CodeBlock label="Configure and manually run a notification">{`event manager applet MANUAL-LAB-NOTICE
 event none
 action 1 syslog msg "Manual EEM test completed"
!
Router# event manager run MANUAL-LAB-NOTICE`}</CodeBlock>
						<div className="mt-5 rounded-2xl border border-[#d6e5e7] bg-[#f7fafa] p-5 text-sm leading-6">
							<strong className="text-[#071126]">Action numbering:</strong> EEM runs actions in numerical order. Decimal action numbers such as <code>action 2.1</code> can be used to insert a step between numbered actions.
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="eem-sync-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · Synchronous command handling</p>
							<h2 id="eem-sync-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Control a CLI command before it executes</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							Normally, an event policy may run alongside the command that triggered it. Specify
							<code> sync yes</code> when the applet must run first and decide whether the original
							command is allowed to continue.
						</p>
						<SyncBlockingDiagram />
						<div className="mt-5 grid gap-4 lg:grid-cols-2">
							<CodeBlock label="Lab example · block matching process commands">{`event manager applet LAB-BLOCK-SHOW-PROCESSES
 event cli pattern "show proc" sync yes
 action 1 syslog priority critical msg "Process command blocked by lab policy"
 action 2 puts "This command is blocked in this lab!"
 action 3 set _exit_status "0"`}</CodeBlock>
							<div className="space-y-4">
								<InfoCard title="Exit status">In this synchronous example, setting <code>_exit_status</code> to <code>0</code> blocks the original command; setting it to <code>1</code> allows the command to continue.</InfoCard>
								<InfoCard title="Choose patterns carefully">The <code>show proc</code> prefix catches process and processes variants. A broader prefix such as <code>show pro</code> can also match unrelated commands like <code>show protocols</code>. Consider command forms such as <code>do show proc</code> when testing bypasses.</InfoCard>
							</div>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5">
							<ShieldAlert size={20} className="mt-0.5 shrink-0 text-[#8a530e]" />
							<p className="text-sm leading-6"><strong className="text-[#071126]">Operational caution:</strong> An EEM policy that blocks CLI commands can interfere with troubleshooting and operations. Test the pattern on a lab router, document the behavior, and provide a safe way to remove or disable the applet.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="eem-confirm-alias-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">05 · CLI prompt and alias</p>
							<h2 id="eem-confirm-alias-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Automate a confirmation prompt</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							A manual applet can run a CLI command and respond to its confirmation prompt. In this
							example, the prompt brackets are escaped in the pattern, then an EXEC alias provides a
							short command to run the applet.
						</p>
						<CodeBlock label="Lab-only clear counters shortcut">{`event manager applet CLEAR-LAB-COUNTERS
 event none
 action 1 cli command "enable"
 action 2 cli command "clear counters" pattern "\\[confirm\\]"
 action 3 cli command "y"
!
alias exec cc event manager run CLEAR-LAB-COUNTERS`}</CodeBlock>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5">
							<ShieldAlert size={20} className="mt-0.5 shrink-0 text-[#8a530e]" />
							<p className="text-sm leading-6"><strong className="text-[#071126]">This changes device counters:</strong> <code>clear counters</code> resets interface counters, which affects monitoring and troubleshooting baselines. Try the applet only on a lab device and verify the platform's exact prompt text.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="eem-ip-sla-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">06 · IP SLA and track</p>
							<h2 id="eem-ip-sla-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Alert when a neighbor becomes unreachable</h2>
						</div>
						<p className="mb-5 text-base leading-7">
							IP SLA can periodically probe a remote address. Track the probe's reachability, then
							use an EEM track event to report a transition to down. This two-router example uses a
							directly connected IPv4 link.
						</p>
						<IpSlaDiagram />
						<div className="mt-5 grid gap-4 lg:grid-cols-2">
							<CodeBlock label="Configure the directly connected interfaces">{`! R1
interface Ethernet0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown
!
! R2
interface Ethernet0/0
 ip address 192.168.1.2 255.255.255.0
 no shutdown`}</CodeBlock>
							<CodeBlock label="Probe, track, and alert from R1">{`ip sla 10
 icmp-echo 192.168.1.2
 timeout 5000
 frequency 10
!
ip sla schedule 10 life forever start-time now
track 10 ip sla 10 reachability
!
event manager applet EEM_IP_SLA
 event track 10 state down
 action 1 syslog msg "IP SLA 10 is down"
 action 2 puts "IP SLA 10 is down!"`}</CodeBlock>
						</div>
						<p className="mt-5 text-sm leading-6"><code>timeout 5000</code> sets the response wait in milliseconds; <code>frequency 10</code> sets the probe interval in seconds. To test in a lab, shut down R2's interface and verify the track state and EEM syslog message on R1.</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="eem-detectors-actions-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">07 · Quick reference</p>
							<h2 id="eem-detectors-actions-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Common EEM detectors and actions</h2>
						</div>
						<div className="grid gap-5 lg:grid-cols-2">
							<div className="rounded-2xl border border-[#d6e5e7] bg-[#f7fafa] p-5">
								<h3 className="font-bold text-[#071126]">Event detectors</h3>
								<ul className="mt-3 space-y-2 text-sm leading-6">
									<li>SNMP object or notification events</li>
									<li>Syslog messages matched by a pattern or regular expression</li>
									<li>Interface counter thresholds</li>
									<li>CLI input matched by a pattern</li>
									<li><code>event none</code> for manual execution and testing</li>
									<li>Countdown, watchdog, and CRON timers</li>
									<li>IP SLA and NetFlow events</li>
								</ul>
							</div>
							<div className="rounded-2xl border border-[#d6e5e7] bg-[#f7fafa] p-5">
								<h3 className="font-bold text-[#071126]">Applet actions</h3>
								<ul className="mt-3 space-y-2 text-sm leading-6">
									<li>Send email or a prioritized syslog message</li>
									<li>Run Cisco IOS CLI commands</li>
									<li>Generate SNMP traps</li>
									<li>Collect system information for an event</li>
									<li>Switch to a standby processor on supported redundant platforms</li>
									<li>Reload a router when explicitly configured</li>
								</ul>
							</div>
						</div>
						<div className="mt-5 flex gap-3 rounded-2xl border border-[#f1d7b6] bg-[#fff8ed] p-5">
							<ShieldAlert size={20} className="mt-0.5 shrink-0 text-[#8a530e]" />
							<p className="text-sm leading-6"><strong className="text-[#071126]">Least impact first:</strong> Some EEM actions can change configuration, interrupt traffic, or reload a device. Review triggers and permissions, test in a lab, and use explicit guard conditions before enabling operational applets.</p>
						</div>
					</section>

					<section className="rounded-3xl border border-[#c9dfe2] bg-[#e8f3f4] p-5 sm:p-8" aria-labelledby="eem-review-title">
						<h2 id="eem-review-title" className="text-2xl font-bold text-[#071126]">EEM review</h2>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />An applet joins an event detector with ordered actions; <code>set</code> changes applet variables.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Use anchored CLI patterns and mode filters to avoid unintended matches.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Use <code>event none</code> and <code>event manager run</code> for manual applet execution.</li>
							<li className="flex gap-3 rounded-xl bg-white p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Synchronous CLI events can control command execution; IP SLA and track can trigger reachability alerts.</li>
						</ul>
					</section>
				</article>

				<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#c9dfe2] px-5 py-2.5 text-sm font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4]">
					<ArrowLeft size={16} /> Back to CCNP ENCOR Knowledge Hub
				</Link>
			</div>
		</main>
	);
}
