import { ArrowLeft, BookOpen, Clock, Folder } from "lucide-react";
import { Link } from "react-router-dom";
import aaaWithImage from "../../../../../../../assets/ccnp-encor-aaa-with-aaa.jpg";
import aaaWithoutImage from "../../../../../../../assets/ccnp-encor-aaa-without-aaa.jpg";
import CCNPEncorTutorialSidebar from "./ccnpEncorTutorialSidebar";

const hubPath = "/modules/programs/ccnp/enterprise/knowledge-hub";
const coppPath = `${hubPath}/copp-tutorial`;

function CodeBlock({ children, label = "Cisco IOS / IOS XE · illustrative configuration" }) {
	return (
		<div className="my-5 overflow-hidden rounded-2xl border border-[#d8e2ed] bg-[#0d1728] shadow-[0_12px_28px_rgba(13,23,40,0.12)]">
			<div className="border-b border-white/10 bg-[#15243a] px-4 py-3">
				<span className="text-sm font-bold text-[#dceaff]">{label}</span>
			</div>
			<pre className="overflow-x-auto p-4 text-xs leading-6 text-[#d5e7f2] sm:p-5 sm:text-sm"><code>{children}</code></pre>
		</div>
	);
}

function ConceptCard({ number, title, tone, children }) {
	const tones = {
		blue: "border-[#cfe0f2] bg-[#f3f8ff] text-[#315d8c]",
		cyan: "border-[#cde7e8] bg-[#f1fafa] text-[#236c75]",
		violet: "border-[#dfd4ef] bg-[#f8f5fc] text-[#674a91]",
		amber: "border-[#f0dfc4] bg-[#fff9ed] text-[#805c2b]",
	};

	return (
		<div className={`rounded-2xl border p-5 ${tones[tone]}`}>
			<div className="flex items-center gap-3">
				<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/80 text-sm font-extrabold">{number}</span>
				<h3 className="font-bold">{title}</h3>
			</div>
			<p className="mt-3 text-sm leading-6 text-[#526584]">{children}</p>
		</div>
	);
}

function ComparisonTable() {
	const rows = [
		["Typical transport", "UDP; standardized ports are 1812 (authentication) and 1813 (accounting). Older deployments may use 1645/1646.", "TCP port 49."],
		["Packet protection", "In classic RADIUS, the User-Password attribute is protected with the shared secret; other attributes are not generally encrypted by RADIUS. Use a protected network or a supported secure transport where required.", "The shared secret protects the TACACS+ packet body, while the header remains readable. This is not a substitute for secure transport and strong secret management."],
		["AAA behavior", "Authentication and authorization information are commonly handled together in an access transaction; accounting is a separate service.", "Authentication, authorization, and accounting are separate functions, allowing policy decisions to be handled independently."],
		["Device administration", "Authorization is generally attribute-based; command-by-command control is not the common strength of classic network-device RADIUS.", "Commonly used for administrator access with per-command authorization and command accounting, when supported and configured."],
		["Network access / EAP", "Widely used as the backend protocol for 802.1X and EAP-based network access.", "Not the standard RADIUS-style EAP transport; do not assume TACACS+ provides EAP authentication."],
		["Standards context", "RADIUS is defined by IETF standards, including RFC 2865 and RFC 2866; later RFCs update its use and transport.", "Cisco-originated TACACS+ is documented in RFC 8907. RFC 1492 describes the older TACACS protocol, not the current TACACS+ specification."],
	];

	return (
		<div className="mt-5 overflow-x-auto rounded-2xl border border-[#d8e0e8]">
			<table className="w-full min-w-[760px] border-collapse text-left text-sm">
				<thead className="bg-[#eef4fb] text-[#243d5c]">
					<tr>
						<th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">Feature</th>
						<th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">RADIUS</th>
						<th className="border-b border-[#d8e0e8] px-4 py-3 font-bold">TACACS+</th>
					</tr>
				</thead>
				<tbody>
					{rows.map(([feature, radius, tacacs]) => (
						<tr key={feature} className="odd:bg-white even:bg-[#fafcfd]">
							<th scope="row" className="w-[170px] border-b border-[#e5ebf0] px-4 py-3 align-top font-semibold text-[#294968]">{feature}</th>
							<td className="border-b border-[#e5ebf0] px-4 py-3 align-top leading-6 text-[#526584]">{radius}</td>
							<td className="border-b border-[#e5ebf0] px-4 py-3 align-top leading-6 text-[#526584]">{tacacs}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export default function CCNPEncorAaaArticle() {
	return (
		<main className="min-h-screen bg-white text-[#526584]">
			<div className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-10">
				<nav className="mb-6 flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span>/</span>
					<Link to={hubPath} className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span>/</span>
					<span className="min-w-0 truncate text-[#8492a9]">5.3 AAA, TACACS+ and RADIUS</span>
				</nav>

				<div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
					<article className="min-w-0 break-words rounded-[24px] border border-[#dbe5f5] px-6 py-9 sm:px-10 sm:py-11">
						<div className="inline-flex items-center gap-2 rounded-full bg-[#eaf1fa] px-4 py-2 text-sm font-semibold text-[#315d8c]"><Folder size={15} /> CCNP ENCOR · 5.3 Security</div>
						<h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#071126] sm:text-5xl">AAA, TACACS+ and RADIUS</h1>
						<p className="mt-4 flex min-w-0 items-center gap-2 text-base text-[#7b8ca7]"><Clock size={17} /> 20 min read · CCNP ENCOR 5.3 · Security</p>

						<div className="mt-8 rounded-2xl border border-[#cbdced] bg-gradient-to-br from-[#f3f8ff] to-[#f8f5fc] p-5 leading-7 text-[#3d4d61]">
							<p><strong className="text-[#172642]">AAA</strong> is a framework for controlling identity, permissions, and audit records. A network device can consult a central server for administrative logins or network-access decisions, apply the returned policy, and record configured activity.</p>
							<p className="mt-3 text-sm leading-6">RADIUS and TACACS+ are client/server protocols commonly used between a network access device and an AAA server. They overlap, but differ in transport, packet protection, and how they handle authorization.</p>
						</div>

						<section id="why-aaa" className="mt-10 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Why use centralized AAA?</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">With only local device credentials, each switch or router must hold and maintain its own users. A person who gets onto the network may also have broader access than intended, and it can be difficult to identify which administrator performed an action.</p>
							<div className="mt-5 grid gap-4 sm:grid-cols-2">
								<ConceptCard number="LOCAL" title="Local-only access" tone="amber">Credentials are stored separately on each device. This is simple for a small lab, but increases configuration effort, makes policy inconsistent, and provides limited centralized auditing or command control.</ConceptCard>
								<ConceptCard number="AAA" title="Centralized decision" tone="blue">The device asks a protected AAA service to authenticate a user and, when configured, obtain authorization policy and send accounting records. Central management can simplify changes and support per-command decisions.</ConceptCard>
							</div>
							<figure className="mt-6 overflow-hidden rounded-2xl border border-[#d8e2ed] bg-[#f7faff]">
								<img src={aaaWithoutImage} alt="PDF figure showing local-only device login without a central AAA server, followed by direct access to internal resources." className="block h-auto w-full" loading="lazy" decoding="async" />
								<figcaption className="border-t border-[#d8e2ed] px-4 py-3 text-sm leading-6 text-[#71819b]">Original “without AAA” network architecture figure from the supplied PDF.</figcaption>
							</figure>
							<div className="mt-5 grid gap-4 sm:grid-cols-2">
								<div className="rounded-2xl border border-[#cde7e8] bg-[#f1fafa] p-5">
									<h3 className="font-bold text-[#236c75]">Benefits</h3>
									<ul className="mt-3 space-y-2 pl-5 text-sm leading-6 text-[#526584]">
										<li className="list-disc">Centralized user and access-policy administration.</li>
										<li className="list-disc">Permit or reject selected services and, with suitable systems, commands.</li>
										<li className="list-disc">Accounting records can support audits and incident review.</li>
										<li className="list-disc">AAA servers can be isolated behind firewalls and restricted to approved network devices.</li>
									</ul>
								</div>
								<div className="rounded-2xl border border-[#f0dfc4] bg-[#fff9ed] p-5">
									<h3 className="font-bold text-[#805c2b]">Operational considerations</h3>
									<ul className="mt-3 space-y-2 pl-5 text-sm leading-6 text-[#715c36]">
										<li className="list-disc">Servers and the network path to them must be available and sized for authentication demand.</li>
										<li className="list-disc">A failed or misconfigured AAA path can lock out administrators.</li>
										<li className="list-disc">Shared local logins offer limited individual accountability and cannot provide centralized per-command policy.</li>
										<li className="list-disc">Protect login attempts against brute-force abuse with appropriate device and network controls.</li>
										<li className="list-disc">Maintain a tested recovery method and avoid storing shared secrets in source control.</li>
									</ul>
								</div>
							</div>
							<p className="mt-4 text-sm leading-6 text-[#71819b]">AAA server software is available for different operating systems, including Windows and Unix/Linux; supported platforms depend on the specific product.</p>
						</section>

						<section id="three-as" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">The three A's</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">These functions answer different questions. A system may use only authentication, or combine it with authorization and accounting.</p>
							<div className="mt-5 grid gap-4 sm:grid-cols-3">
								<ConceptCard number="01" title="Authentication · Who are you?" tone="blue">Verifies an identity, commonly with a username and password, certificate, or another supported credential. Example: authenticate an administrator before enabling a device login.</ConceptCard>
								<ConceptCard number="02" title="Authorization · What may you do?" tone="violet">Determines permitted services, resources, privilege levels, or commands after identity is known. Example: allow an operator to run show commands but deny configuration changes.</ConceptCard>
								<ConceptCard number="03" title="Accounting · What happened?" tone="cyan">Records configured session or activity details, such as login time, duration, and supported command events. These records can support auditing and operational review.</ConceptCard>
							</div>
							<div className="mt-5 rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
								<h3 className="font-bold text-[#294968]">One user, three decisions</h3>
								<p className="mt-2 text-sm leading-6 text-[#526584]">Authentication: “Is this user_tom, using an accepted credential?” Authorization: “May user_tom access the LearnCCNA service over HTTP?” Accounting: “Which session or permitted actions were recorded, and for how long?” A successful login by itself does not mean every action is authorized or automatically logged.</p>
							</div>
						</section>

						<section id="aaa-flow" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">How an AAA exchange works</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">For device administration, the router or switch acts as the AAA client (also called the network access server). It sends an authentication request to the configured server, applies the response, and sends accounting messages if accounting is enabled.</p>
							<ol className="mt-5 grid gap-3 sm:grid-cols-2">
								{[
									["1", "Access request", "A user attempts a device login or network-access session."],
									["2", "AAA query", "The network device sends the appropriate request to a configured RADIUS or TACACS+ server."],
									["3", "Decision", "The server accepts or rejects authentication and may return authorization attributes or policy."],
									["4", "Enforcement", "The device opens the permitted session or service and applies the returned access level."],
									["5", "Accounting", "If configured, the device sends start, stop, or supported activity records for later review."],
									["6", "Network access", "Only the services allowed by the applied policy should be available to the authenticated user."],
								].map(([number, title, text]) => (
									<li key={number} className="flex gap-4 rounded-2xl border border-[#dbe5f5] bg-white p-4">
										<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f3f4] text-sm font-extrabold text-[#005b6b]">{number}</span>
										<div><h3 className="font-bold text-[#294968]">{title}</h3><p className="mt-1 text-sm leading-6 text-[#526584]">{text}</p></div>
									</li>
								))}
							</ol>
							<figure className="mt-6 overflow-hidden rounded-2xl border border-[#d8e2ed] bg-[#f7faff]">
								<img src={aaaWithImage} alt="PDF figure showing a user request sent through a network access device to a RADIUS or TACACS+ server for authentication, authorization, and accounting." className="block h-auto w-full" loading="lazy" decoding="async" />
								<figcaption className="border-t border-[#d8e2ed] px-4 py-3 text-sm leading-6 text-[#71819b]">Original centralized AAA access-flow figure from the supplied PDF.</figcaption>
							</figure>
							<div className="mt-5 rounded-xl border border-[#dbe5f5] bg-[#f7fbff] p-4 text-sm leading-6 text-[#526584]">
								<strong className="text-[#294968]">Network access note:</strong> 802.1X provides port-based access control for a LAN or WLAN and can hold ordinary network access until authentication succeeds, restricting unauthenticated endpoints to limited protocols. RADIUS commonly carries the EAP exchange between an authenticator and an authentication server. A device may use local credentials or remote AAA for other workflows; these are distinct from the 802.1X process.
							</div>
						</section>

						<section id="radius-vs-tacacs" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">RADIUS compared with TACACS+</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">Both protocols let a network device consult a remote service, but their different design choices make them a better fit for different tasks.</p>
							<ComparisonTable />
							<div className="mt-5 grid gap-4 sm:grid-cols-2">
								<div className="rounded-2xl border border-[#cde7e8] bg-[#f1fafa] p-5">
									<h3 className="font-bold text-[#236c75]">A common RADIUS choice</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">Use RADIUS for 802.1X and enterprise network access, including EAP-based authentication, where the access device and server support the required method.</p>
								</div>
								<div className="rounded-2xl border border-[#dfd4ef] bg-[#f8f5fc] p-5">
									<h3 className="font-bold text-[#674a91]">A common TACACS+ choice</h3>
									<p className="mt-2 text-sm leading-6 text-[#526584]">Use TACACS+ for centralized administration of network devices when separate authentication, authorization, and accounting or per-command policy is needed and supported.</p>
								</div>
							</div>
							<p className="mt-4 text-sm leading-6 text-[#71819b]">RADIUS originated in dial-in access and later became common in enterprise network access. Its history alone does not determine the security of a deployment; evaluate the exact version, attributes, and transport protection in use.</p>
							<p className="mt-4 text-sm leading-6 text-[#71819b]">Do not treat the historical comparison as a guarantee for every product. Exact authorization, accounting, encryption, and EAP capabilities depend on the protocol version and implementation.</p>
						</section>

						<section id="configuration-steps" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">AAA configuration workflow</h2>
							<ol className="mt-4 space-y-3 pl-5 text-sm leading-6 text-[#526584]">
								<li className="list-decimal"><strong className="text-[#294968]">Enable AAA:</strong> turn on the device's AAA model.</li>
								<li className="list-decimal"><strong className="text-[#294968]">Define server reachability:</strong> configure the RADIUS or TACACS+ server, transport settings, and matching shared secret.</li>
								<li className="list-decimal"><strong className="text-[#294968]">Create method lists:</strong> select authentication, authorization, and accounting methods and their fallback order.</li>
								<li className="list-decimal"><strong className="text-[#294968]">Apply the policy:</strong> bind the intended method list to the console, VTY, or relevant access service.</li>
								<li className="list-decimal"><strong className="text-[#294968]">Test and recover:</strong> verify allowed and rejected cases, server-failure behavior, and out-of-band access before relying on the policy.</li>
							</ol>
							<CodeBlock label="RADIUS login with local fallback · illustrative example">{`Switch(config)# aaa new-model
!
! Use a current shared secret on the device and the AAA server.
Switch(config)# radius-server host 192.0.2.10 auth-port 1812 acct-port 1813 key <shared-secret>
!
Switch(config)# aaa authentication login VTY-LOGIN group radius local
Switch(config)# line vty 0 4
Switch(config-line)# login authentication VTY-LOGIN
Switch(config-line)# transport input ssh`}</CodeBlock>
							<p className="mt-3 leading-7 text-[#3d4d61]">The example uses a named login method list. The legacy <code>radius-server host</code> form is retained because it appears in the supplied tutorial; modern IOS/IOS XE releases may prefer a named <code>radius server</code> object and server group. Use CLI help for the actual platform syntax.</p>
							<div className="mt-4 rounded-xl border border-[#f0dfc4] bg-[#fff9ed] p-4 text-sm leading-6 text-[#715c36]"><strong>Port versions:</strong> the PDF describes historical RADIUS defaults 1645/1646. Current standard ports are UDP 1812 for authentication and UDP 1813 for accounting; older deployments can still use the legacy ports when explicitly configured.</div>
							<CodeBlock label="Legacy radius-server host syntax">{`radius-server host {hostname | ip-address} [auth-port port-number] [acct-port port-number] [timeout seconds] [retransmit retries] [key string] [alias hostname-or-address]`}</CodeBlock>
							<p className="mt-4 leading-7 text-[#3d4d61]">The shared secret must match on the client and server. The examples deliberately use placeholders rather than real passwords or keys.</p>
						</section>

						<section id="method-lists" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Method lists, order, and fallback</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">A method list tells IOS which authentication source to try and in what order. The <code>default</code> list is the default for login connections unless a line or service has another list applied. A named list must be explicitly attached where it is used.</p>
							<CodeBlock label="Apply a named list to VTY lines">{`Switch(config)# aaa authentication login DEVICE-LOGIN group radius local
Switch(config)# line vty 0 4
Switch(config-line)# login authentication DEVICE-LOGIN
Switch(config-line)# transport input ssh`}</CodeBlock>
							<div className="mt-4 rounded-xl border border-[#dbe5f5] bg-[#f7fbff] p-4 text-sm leading-6 text-[#526584]"><strong className="text-[#294968]">Important fallback behavior:</strong> IOS proceeds to the next method when the previous method returns an error, such as an unreachable or nonresponsive server. If RADIUS is reachable and explicitly rejects a user, the device does not normally treat that rejection as a server failure and fall back to the local database.</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">The <code>local</code> method checks the device's local username database if the preceding server method is unavailable. A local account therefore provides a recovery path for server outages, not a way to override an intentional server-side rejection. If seamless user access during an outage is required, keep the relevant local accounts aligned with the remote identities and test the fallback path; the credentials are not synchronized automatically.</p>
						</section>

						<section id="local-users" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Local users and safe recovery</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">IOS can keep a local user database for standalone authentication or as a carefully controlled fallback. Avoid the legacy <code>password</code> form when it would leave credentials in clear text in the configuration; use a supported secret/hash form and secure the configuration itself.</p>
							<CodeBlock label="Create a local recovery account">{`Switch(config)# username <operator-name> secret <strong-unique-secret>`}</CodeBlock>
							<p className="mt-3 leading-7 text-[#3d4d61]">The older syntax <code>username &lt;name&gt; password &lt;password&gt;</code> is less suitable for stored credentials. IOS secret storage formats vary by release; protect configuration backups and use unique secrets rather than reusing a production password in a lab example.</p>
							<div className="mt-5 grid gap-4 sm:grid-cols-2">
								<ConceptCard number="DEFAULT" title="Default method list" tone="blue">A list named <code>default</code> is available to login connections unless an explicit line-level list overrides it. The PDF's example applies a default RADIUS/local list to VTY, console, AUX, and other login lines.</ConceptCard>
								<ConceptCard number="NAMED" title="Named method list" tone="violet">A name such as <code>DEVICE-LOGIN</code> has no effect until attached with <code>login authentication DEVICE-LOGIN</code> under the desired line configuration.</ConceptCard>
							</div>
						</section>

						<section id="tacacs-config" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">TACACS+ authentication example</h2>
							<p className="mt-3 leading-7 text-[#3d4d61]">The following legacy-style example tries TACACS+ first, then uses local authentication if the server is unavailable. Some releases use named TACACS+ server objects and groups instead.</p>
							<CodeBlock>{`Switch(config)# aaa new-model
Switch(config)# tacacs-server host 203.0.113.20
Switch(config)# tacacs-server key <shared-secret>
Switch(config)# aaa authentication login default group tacacs+ local`}</CodeBlock>
							<div className="mt-4 rounded-xl border border-[#dbe5f5] bg-[#f7fbff] p-4 text-sm leading-6 text-[#526584]">For a named-server configuration, platforms commonly provide a <code>tacacs server</code> object with an address and key, then a <code>aaa group server tacacs+</code> group. Check the target IOS/IOS XE version's command reference before applying either form.</div>
							<p className="mt-4 leading-7 text-[#3d4d61]">When adding authorization or accounting, configure those functions separately; enabling login authentication alone configures only the first “A.” Example method-list forms are shown below and must be adapted to platform and policy requirements.</p>
							<CodeBlock label="Illustrative authorization and accounting method lists">{`aaa authorization exec default group tacacs+ local
aaa authorization commands 15 default group tacacs+ local
aaa accounting exec default start-stop group tacacs+
aaa accounting commands 15 default start-stop group tacacs+`}</CodeBlock>
						</section>

						<section id="practice" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Check your understanding</h2>
							<div className="mt-5 space-y-4">
								<details className="group rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
									<summary className="cursor-pointer font-bold text-[#294968]">1. A console uses <code>aaa authentication login NO_AUTH none</code> and <code>login authentication NO_AUTH</code>. What credentials are required?</summary>
									<p className="mt-3 text-sm leading-6 text-[#526584]">None. The selected method is <code>none</code>, so this list does not authenticate the login. This is dangerous on a production console; use only for a controlled lab or recovery scenario with physical access controls.</p>
								</details>
								<details className="group rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
									<summary className="cursor-pointer font-bold text-[#294968]">2. What is the method order in <code>aaa authentication login default group radius local line</code>?</summary>
									<p className="mt-3 text-sm leading-6 text-[#526584]">The device tries the RADIUS group, then local users, then the line password, advancing when the previous method is unavailable or returns an error. A reachable server's explicit reject is not the same as an unavailable server.</p>
								</details>
								<details className="group rounded-2xl border border-[#dbe5f5] bg-[#f7fbff] p-5">
									<summary className="cursor-pointer font-bold text-[#294968]">3. What happens with <code>aaa authentication login default group tacacs+ enable</code> if TACACS+ cannot be reached?</summary>
									<p className="mt-3 text-sm leading-6 text-[#526584]">IOS attempts the enable method after the TACACS+ method reports an error, so the enable secret/password may be used. The order and fallback behavior should be tested before deployment.</p>
								</details>
							</div>
						</section>

						<section id="references" className="mt-12 scroll-mt-24">
							<h2 className="text-2xl font-bold text-[#111a2d]">Further reading</h2>
							<ul className="mt-4 space-y-3 text-sm leading-6 text-[#526584]">
								<li><a className="break-all font-semibold text-[#005b6b] underline" href="https://www.rfc-editor.org/rfc/rfc2865" target="_blank" rel="noreferrer">RFC 2865 · Remote Authentication Dial In User Service (RADIUS)</a></li>
								<li><a className="break-all font-semibold text-[#005b6b] underline" href="https://www.rfc-editor.org/rfc/rfc2866" target="_blank" rel="noreferrer">RFC 2866 · RADIUS Accounting</a></li>
								<li><a className="break-all font-semibold text-[#005b6b] underline" href="https://www.rfc-editor.org/rfc/rfc8907" target="_blank" rel="noreferrer">RFC 8907 · The TACACS+ Protocol</a></li>
								<li><a className="break-all font-semibold text-[#005b6b] underline" href="https://www.cisco.com/c/en/us/support/docs/security-vpn/terminal-access-controller-access-control-system-tacacs-/10384-security.html" target="_blank" rel="noreferrer">Cisco · TACACS+ and RADIUS comparison</a></li>
								<li><a className="break-all font-semibold text-[#005b6b] underline" href="https://www.cisco.com/c/dam/en/us/products/collateral/security/secure-access-control-server-windows/prod_white_paper0900aecd80737943.pdf" target="_blank" rel="noreferrer">Cisco · RADIUS and TACACS+ protocol white paper</a></li>
								<li><a className="break-all font-semibold text-[#005b6b] underline" href="https://www.cisco.com/c/en/us/td/docs/ios/12_2/security/configuration/guide/fsecur_c/scfathor.html" target="_blank" rel="noreferrer">Cisco IOS · AAA authorization configuration reference</a></li>
								<li><a className="break-all font-semibold text-[#005b6b] underline" href="https://www.cisco.com/c/en/us/td/docs/ios/12_2/security/configuration/guide/fsecur_c/scfacct.html" target="_blank" rel="noreferrer">Cisco IOS · AAA accounting configuration reference</a></li>
							</ul>
							<p className="mt-4 text-sm leading-6 text-[#71819b]">Cisco IOS 12.2 documentation is retained here because it appears in the supplied tutorial; use the configuration guide for the installed IOS/IOS XE release for current commands and feature support.</p>
						</section>

						<div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#e1e8f3] pt-6">
							<Link to={hubPath} className="inline-flex items-center gap-2 rounded-xl border border-[#c9dfe2] px-4 py-3 text-sm font-bold text-[#005b6b] transition hover:bg-[#f0f8f8]"><BookOpen size={16} /> Back to Knowledge Hub</Link>
							<Link to={coppPath} className="inline-flex items-center gap-2 rounded-xl bg-[#005b6b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#004653]"><ArrowLeft size={16} /> Previous: 5.2 CoPP</Link>
						</div>
					</article>
					<CCNPEncorTutorialSidebar activeNumber="5.3" />
				</div>
			</div>
		</main>
	);
}
