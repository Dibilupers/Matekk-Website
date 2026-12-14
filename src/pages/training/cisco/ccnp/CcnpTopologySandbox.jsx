import { useEffect, useRef, useState } from "react";
import { Network, Plus, RotateCcw, Trash2, Unplug } from "lucide-react";
import { createLabState, execute, promptFor } from "../ccna/labs/labEngine";

const STORAGE_KEY = "matekk-ccnp-practice-lab:topology:v1";
const ROUTER_INTERFACES = ["g0/0", "g0/1"];

function isRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}

function createEmptySandbox() {
	const lab = {
		id: "ccnp-topology-sandbox",
		level: "Advanced",
		title: "My CCNP topology",
		devices: {},
		editable: [],
		links: [],
		tasks: [],
	};
	return {
		lab,
		state: createLabState(lab),
		session: { deviceName: "", input: "", lines: {} },
	};
}

function isValidSandbox(value) {
	if (
		!isRecord(value)
		|| value.version !== 1
		|| !isRecord(value.sandbox)
		|| !isRecord(value.sandbox.lab)
		|| value.sandbox.lab.id !== "ccnp-topology-sandbox"
		|| !isRecord(value.sandbox.lab.devices)
		|| !Array.isArray(value.sandbox.lab.editable)
		|| !Array.isArray(value.sandbox.lab.links)
		|| !isRecord(value.sandbox.state)
		|| !isRecord(value.sandbox.state.devices)
		|| !isRecord(value.sandbox.state.consoles)
		|| !isRecord(value.sandbox.state.initial)
		|| !isRecord(value.session)
		|| typeof value.session.deviceName !== "string"
		|| typeof value.session.input !== "string"
		|| !isRecord(value.session.lines)
	) return false;

	const names = Object.keys(value.sandbox.lab.devices);
	if (names.length > 6 || Object.keys(value.sandbox.state.devices).length !== names.length) return false;
	if (!value.sandbox.lab.editable.every((name) => names.includes(name))) return false;
	for (const name of names) {
		const device = value.sandbox.lab.devices[name];
		const savedDevice = value.sandbox.state.devices[name];
		if (
			!isRecord(device)
			|| device.kind !== "router"
			|| !isRecord(device.interfaces)
			|| !isRecord(savedDevice)
			|| savedDevice.kind !== "router"
			|| !isRecord(savedDevice.interfaces)
			|| !isRecord(value.sandbox.state.consoles[name])
			|| ROUTER_INTERFACES.some((ifName) => !isRecord(savedDevice.interfaces[ifName]))
		) return false;
	}
	const hasEndpoint = (endpoint) => {
		if (typeof endpoint !== "string") return false;
		const [name, ifName, ...extra] = endpoint.split(":");
		return extra.length === 0 && Boolean(value.sandbox.lab.devices[name]?.interfaces?.[ifName]);
	};
	return value.sandbox.lab.links.every((link) =>
		isRecord(link) && hasEndpoint(link.a) && hasEndpoint(link.b),
	) && Object.entries(value.session.lines).every(([name, lines]) =>
		names.includes(name) && Array.isArray(lines) && lines.every((line) => typeof line === "string"),
	);
}

function readSavedSandbox() {
	try {
		const serialized = window.localStorage.getItem(STORAGE_KEY);
		if (serialized === null) return { value: createEmptySandbox(), error: null };
		const saved = JSON.parse(serialized);
		if (!isValidSandbox(saved)) {
			throw new TypeError("Saved CCNP topology data has an invalid structure.");
		}
		return { value: { ...saved.sandbox, session: saved.session }, error: null };
	} catch (error) {
		console.error("Unable to restore the saved CCNP topology sandbox.", error);
		return { value: createEmptySandbox(), error };
	}
}

function mergeExistingState(nextLab, current) {
	const nextState = createLabState(nextLab);
	for (const name of Object.keys(nextLab.devices)) {
		if (!current.lab.devices[name]) continue;
		nextState.devices[name] = structuredClone(current.state.devices[name]);
		nextState.consoles[name] = structuredClone(current.state.consoles[name]);
		nextState.initial[name] = current.state.initial[name];
	}
	return nextState;
}

export default function CcnpTopologySandbox() {
	const [restoreResult] = useState(readSavedSandbox);
	const [sandbox, setSandbox] = useState(() => ({
		lab: restoreResult.value.lab,
		state: restoreResult.value.state,
	}));
	const [session, setSession] = useState(() => restoreResult.value.session);
	const [sourcePort, setSourcePort] = useState("");
	const [destinationPort, setDestinationPort] = useState("");
	const [persistenceMessage, setPersistenceMessage] = useState(() => (
		restoreResult.error
			? "The previous topology could not be restored; an empty topology was opened."
			: "Your topology saves automatically on this device."
	));
	const saveErrorLogged = useRef(false);
	const { lab, state } = sandbox;
	const routers = Object.keys(lab.devices);
	const selectedDevice = routers.includes(session.deviceName) ? session.deviceName : routers[0] ?? "";
	const endpoints = routers.flatMap((name) =>
		ROUTER_INTERFACES.map((ifName) => `${name}:${ifName}`),
	);
	const usedPorts = new Set(lab.links.flatMap(({ a, b }) => [a, b]));
	const availablePorts = endpoints.filter((endpoint) => !usedPorts.has(endpoint));
	const sameDeviceConnection = sourcePort && destinationPort
		&& sourcePort.split(":")[0] === destinationPort.split(":")[0];
	const output = session.lines[selectedDevice] ?? (
		selectedDevice
			? [`${selectedDevice}>`, "Configure an interface, then test reachability with ping.", ""]
			: ["Add a router to start building a topology.", ""]
	);
	const width = Math.max(420, routers.length * 150 + 100);
	const positions = Object.fromEntries(routers.map((name, index) => [name, {
		x: 90 + index * 150,
		y: 90,
	}]));

	useEffect(() => {
		let nextMessage;
		try {
			window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
				version: 1,
				sandbox,
				session,
			}));
			saveErrorLogged.current = false;
			nextMessage = (
				restoreResult.error
					? "Current topology is saved; the previous save could not be restored."
					: "Saved on this device."
			);
		} catch (error) {
			if (!saveErrorLogged.current) {
				console.error("Unable to save the CCNP topology sandbox.", error);
			}
			saveErrorLogged.current = true;
			nextMessage = "Could not save this topology on your device.";
		}
		const statusTimer = window.setTimeout(() => setPersistenceMessage(nextMessage), 0);
		return () => window.clearTimeout(statusTimer);
	}, [sandbox, session, restoreResult.error]);

	function addRouter() {
		if (routers.length >= 6) return;
		let number = 1;
		while (lab.devices[`R${number}`]) number += 1;
		const name = `R${number}`;
		const device = {
			kind: "router",
			hostname: name,
			interfaces: Object.fromEntries(ROUTER_INTERFACES.map((ifName) => [ifName, { up: false }])),
			routes: [],
			accessLists: {},
			ospf: null,
			secret: "",
		};
		const nextLab = {
			...lab,
			devices: { ...lab.devices, [name]: device },
			editable: [...lab.editable, name],
		};
		setSandbox({
			lab: nextLab,
			state: mergeExistingState(nextLab, sandbox),
		});
		setSession((current) => ({ ...current, deviceName: name }));
	}

	function removeRouter(name) {
		const devices = Object.fromEntries(Object.entries(lab.devices).filter(([deviceName]) => deviceName !== name));
		const nextLab = {
			...lab,
			devices,
			editable: lab.editable.filter((deviceName) => deviceName !== name),
			links: lab.links.filter((link) => !link.a.startsWith(`${name}:`) && !link.b.startsWith(`${name}:`)),
		};
		setSandbox({
			lab: nextLab,
			state: mergeExistingState(nextLab, sandbox),
		});
		setSession((current) => ({
			...current,
			deviceName: current.deviceName === name ? "" : current.deviceName,
			lines: Object.fromEntries(Object.entries(current.lines).filter(([deviceName]) => deviceName !== name)),
		}));
		setSourcePort("");
		setDestinationPort("");
	}

	function connectPorts(event) {
		event.preventDefault();
		if (!sourcePort || !destinationPort || sameDeviceConnection) return;
		setSandbox((current) => ({
			...current,
			lab: {
				...current.lab,
				links: [...current.lab.links, { a: sourcePort, b: destinationPort, net: "Ethernet link" }],
			},
		}));
		setSourcePort("");
		setDestinationPort("");
	}

	function runCommand(event) {
		event.preventDefault();
		const command = session.input.trim();
		if (!command || !selectedDevice) return;
		const prompt = promptFor(state, selectedDevice);
		const result = execute(lab, state, selectedDevice, command);
		setSandbox((current) => ({ ...current, state: result.state }));
		setSession((current) => ({
			...current,
			input: "",
			deviceName: selectedDevice,
			lines: {
				...current.lines,
				[selectedDevice]: [
					...(current.lines[selectedDevice] ?? [`${selectedDevice}>`]),
					`${prompt}${command}`,
					...result.out,
					"",
				],
			},
		}));
	}

	function clearTopology() {
		const fresh = createEmptySandbox();
		setSandbox({ lab: fresh.lab, state: fresh.state });
		setSession(fresh.session);
		setSourcePort("");
		setDestinationPort("");
	}

	return (
		<section className="space-y-4 rounded-2xl border border-[#d6e0ee] bg-white p-5">
			<header className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<p className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#1775EE]">
						<Network size={14} aria-hidden="true" /> Build and test
					</p>
					<h3 className="mt-2 text-xl font-bold text-[#17233d]">Topology Sandbox</h3>
					<p className="mt-1 max-w-3xl text-sm leading-6 text-gray-600">
						Add routers, connect their ports, configure interfaces and static routes, then test with ping. This sandbox saves separately from your CCNP worksheets.
					</p>
				</div>
				<button type="button" onClick={clearTopology} className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
					<RotateCcw size={15} aria-hidden="true" /> Clear topology
				</button>
			</header>
			<p role="status" aria-live="polite" className="text-xs text-gray-600">{persistenceMessage}</p>
			<button
				type="button"
				onClick={addRouter}
				disabled={routers.length >= 6}
				className="inline-flex items-center gap-2 rounded-full bg-[#005b6b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004653] disabled:cursor-not-allowed disabled:opacity-50"
			>
				<Plus size={15} aria-hidden="true" /> Add router
			</button>

			<div className="overflow-x-auto rounded-2xl border border-[#d6e0ee] bg-[#f8fafc] p-3">
				{routers.length ? (
					<svg viewBox={`0 0 ${width} 185`} role="img" aria-label="Your router topology" className="mx-auto h-auto min-w-[420px]">
						{lab.links.map((link) => {
							const [aName] = link.a.split(":");
							const [bName] = link.b.split(":");
							return (
								<g key={`${link.a}-${link.b}`}>
									<line x1={positions[aName].x} y1={positions[aName].y} x2={positions[bName].x} y2={positions[bName].y} stroke="#3b8fc4" strokeWidth="3" />
									<text x={(positions[aName].x + positions[bName].x) / 2} y="72" textAnchor="middle" fontSize="11" fill="#334155">{link.a} ↔ {link.b}</text>
								</g>
							);
						})}
						{routers.map((name) => (
							<g key={name}>
								<circle cx={positions[name].x} cy={positions[name].y} r="27" fill="#1f5f8b" />
								<text x={positions[name].x} y={positions[name].y + 5} fill="#fff" textAnchor="middle" fontSize="12">{state.devices[name].hostname}</text>
								<text x={positions[name].x} y="140" fill="#334155" textAnchor="middle" fontSize="10">
									{state.devices[name].interfaces["g0/0"].ip || "No IP address"}
								</text>
							</g>
						))}
					</svg>
				) : (
					<div className="flex min-h-32 flex-col items-center justify-center gap-2 text-center text-sm text-gray-500">
						<Network size={28} aria-hidden="true" />
						<p>Add a router to start building your topology.</p>
					</div>
				)}
			</div>

			{routers.length > 0 && (
				<div className="grid gap-5 xl:grid-cols-2">
					<section className="space-y-3 rounded-2xl bg-[#f3f8fc] p-4">
						<h4 className="font-bold text-[#17233d]">Devices and connections</h4>
						<ul className="space-y-2">
							{routers.map((name) => (
								<li key={name} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2">
									<button type="button" onClick={() => setSession((current) => ({ ...current, deviceName: name }))} aria-pressed={name === selectedDevice} className="text-sm font-semibold text-[#263654] hover:text-[#005b6b]">
										{name} · Router
									</button>
									<button type="button" onClick={() => removeRouter(name)} aria-label={`Remove ${name}`} className="rounded-full p-2 text-gray-500 hover:bg-red-50 hover:text-red-600">
										<Trash2 size={15} aria-hidden="true" />
									</button>
								</li>
							))}
						</ul>
						<form onSubmit={connectPorts} className="space-y-2 border-t border-[#d6e0ee] pt-3">
							<p className="text-sm font-semibold text-[#263654]">Connect two free ports</p>
							<div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr]">
								<select aria-label="First router port" value={sourcePort} onChange={(event) => setSourcePort(event.target.value)} className="min-w-0 rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm">
									<option value="">Choose port</option>
									{availablePorts.filter((port) => port !== destinationPort).map((port) => <option key={port} value={port}>{port}</option>)}
								</select>
								<Unplug className="mx-auto mt-2 text-[#1775EE]" size={18} aria-hidden="true" />
								<select aria-label="Second router port" value={destinationPort} onChange={(event) => setDestinationPort(event.target.value)} className="min-w-0 rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm">
									<option value="">Choose port</option>
									{availablePorts.filter((port) => port !== sourcePort).map((port) => <option key={port} value={port}>{port}</option>)}
								</select>
							</div>
							{sameDeviceConnection && <p role="alert" className="text-sm text-red-600">Connect ports on two different routers.</p>}
							<button type="submit" disabled={!sourcePort || !destinationPort || Boolean(sameDeviceConnection)} className="rounded-full border border-[#1775EE] px-4 py-2 text-sm font-semibold text-[#1775EE] hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50">
								Connect
							</button>
						</form>
						{lab.links.map((link) => (
							<div key={`${link.a}-${link.b}`} className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 text-xs text-gray-600">
								<span>{link.a} ↔ {link.b}</span>
								<button type="button" onClick={() => setSandbox((current) => ({
									...current,
									lab: { ...current.lab, links: current.lab.links.filter((item) => item !== link) },
								}))} className="font-semibold text-red-600 hover:underline">
									Disconnect
								</button>
							</div>
						))}
					</section>
					<section className="space-y-3 rounded-2xl bg-[#0b1220] p-4 font-mono text-xs leading-5 text-[#d1fae5]">
						<div className="flex flex-wrap items-center gap-2 font-sans">
							<h4 className="mr-2 font-bold text-white">Router console</h4>
							{routers.map((name) => (
								<button key={name} type="button" onClick={() => setSession((current) => ({ ...current, deviceName: name }))} aria-pressed={name === selectedDevice} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${name === selectedDevice ? "bg-[#1775EE] text-white" : "border border-[#93c5fd] text-[#bfdbfe]"}`}>
									{name}
								</button>
							))}
						</div>
						<div className="max-h-64 min-h-40 overflow-auto">
							{output.map((line, index) => <div key={`${index}-${line}`} className="whitespace-pre-wrap break-words">{line || "\u00a0"}</div>)}
							{selectedDevice && (
								<form onSubmit={runCommand} className="flex">
									<span className="whitespace-pre">{promptFor(state, selectedDevice)}</span>
									<input
										value={session.input}
										onChange={(event) => setSession((current) => ({ ...current, input: event.target.value, deviceName: selectedDevice }))}
										aria-label={`${selectedDevice} sandbox command`}
										autoComplete="off"
										autoCapitalize="off"
										spellCheck={false}
										className="min-w-0 flex-1 bg-transparent outline-none"
									/>
								</form>
							)}
						</div>
						<p className="font-sans text-xs text-slate-300">CLI supports interface setup, static routes, <code>show ip route</code>, ping, and traceroute.</p>
					</section>
				</div>
			)}
		</section>
	);
}
