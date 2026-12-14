import { ArrowLeft, BookOpen, Check, Code2 } from "lucide-react";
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

function JsonFlowDiagram() {
	return (
		<figure className="overflow-hidden rounded-2xl border border-[#d6e5e7] bg-white">
			<svg viewBox="0 0 1000 370" role="img" aria-labelledby="python-json-flow-title" className="h-auto w-full">
				<title id="python-json-flow-title">Python objects serialize to JSON text and deserialize back to Python objects</title>
				<defs>
					<marker id="python-json-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
						<path d="M0 0L10 5L0 10Z" fill="#2872dc" />
					</marker>
					<marker id="python-json-reverse-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
						<path d="M0 0L10 5L0 10Z" fill="#16835d" />
					</marker>
				</defs>
				<rect x="12" y="12" width="976" height="346" rx="24" fill="#f7faff" stroke="#d6e5e7" strokeWidth="2" />
				<text x="500" y="54" textAnchor="middle" fill="#172642" fontSize="21" fontWeight="700">Python JSON Serialization and Deserialization</text>

				<rect x="45" y="103" width="270" height="140" rx="18" fill="#eaf4ff" stroke="#79a9dc" strokeWidth="2" />
				<text x="180" y="137" textAnchor="middle" fill="#164b88" fontSize="17" fontWeight="700">Python object</text>
				<text x="180" y="174" textAnchor="middle" fill="#172642" fontSize="14" fontFamily="monospace">&#123;"name": "John",</text>
				<text x="180" y="199" textAnchor="middle" fill="#172642" fontSize="14" fontFamily="monospace">"age": 25&#125;</text>

				<rect x="365" y="103" width="270" height="140" rx="18" fill="#fff6df" stroke="#e2c36d" strokeWidth="2" />
				<text x="500" y="137" textAnchor="middle" fill="#805800" fontSize="17" fontWeight="700">JSON text</text>
				<text x="500" y="174" textAnchor="middle" fill="#172642" fontSize="14" fontFamily="monospace">&#123;"name": "John",</text>
				<text x="500" y="199" textAnchor="middle" fill="#172642" fontSize="14" fontFamily="monospace">"age": 25&#125;</text>

				<rect x="685" y="103" width="270" height="140" rx="18" fill="#e9f8f0" stroke="#83c8a4" strokeWidth="2" />
				<text x="820" y="137" textAnchor="middle" fill="#17623d" fontSize="17" fontWeight="700">Python object</text>
				<text x="820" y="174" textAnchor="middle" fill="#172642" fontSize="14" fontFamily="monospace">&#123;"name": "John",</text>
				<text x="820" y="199" textAnchor="middle" fill="#172642" fontSize="14" fontFamily="monospace">"age": 25&#125;</text>

				<line x1="320" y1="151" x2="355" y2="151" stroke="#2872dc" strokeWidth="4" markerEnd="url(#python-json-arrow)" />
				<line x1="640" y1="151" x2="675" y2="151" stroke="#2872dc" strokeWidth="4" markerEnd="url(#python-json-arrow)" />
				<text x="340" y="126" textAnchor="middle" fill="#2853a0" fontSize="12" fontWeight="700">dumps()</text>
				<text x="660" y="126" textAnchor="middle" fill="#2853a0" fontSize="12" fontWeight="700">loads()</text>

				<path d="M820 274v34H180v-34" fill="none" stroke="#16835d" strokeWidth="3" markerEnd="url(#python-json-reverse-arrow)" />
				<rect x="388" y="287" width="224" height="34" rx="10" fill="#e9f8f0" />
				<text x="500" y="309" textAnchor="middle" fill="#17623d" fontSize="13" fontWeight="700">loads() parses JSON text</text>
			</svg>
			<figcaption className="border-t border-[#e4ecec] px-4 py-3 text-sm leading-6 text-[#66738d] sm:px-5">
				Figure 1: <code>json.dumps()</code> turns a Python object into JSON text; <code>json.loads()</code> parses JSON text into a Python object.
			</figcaption>
		</figure>
	);
}

export default function CCNPEncorPythonArticle() {
	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">Python for ENCOR</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · 6.2 Automation
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Python for ENCOR</h1>
					<p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
						Use Python dictionaries and the built-in <code>json</code> package to prepare data for APIs,
						convert between Python objects and JSON, and read and write JSON files.
					</p>
				</header>

				<article className="mt-8 space-y-8">
					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="python-dictionary-title">
						<div className="mb-5 flex items-center gap-3">
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f3f4] text-[#005b6b]"><Code2 size={21} /></span>
							<div>
								<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">01 · Python data structure</p>
								<h2 id="python-dictionary-title" className="text-2xl font-bold text-[#071126] sm:text-3xl">Start with a dictionary</h2>
							</div>
						</div>
						<p className="mb-5 text-base leading-7">
							A Python dictionary stores values under keys. Dictionaries are useful when representing
							network data because fields such as a device name or interface can be accessed by name.
						</p>
						<CodeBlock label="Create a dictionary">{`data = {
    "name": "John",
    "age": 25
}

print(data["name"])
# John`}</CodeBlock>
						<p className="mt-4 text-sm leading-6">The dictionary is a Python object. When an API expects JSON, serialize the object before sending it; parse a JSON response back into Python before processing its fields.</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="python-json-strings-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">02 · JSON strings</p>
							<h2 id="python-json-strings-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Serialize and deserialize with <code>json</code></h2>
						</div>
						<p className="mb-5 text-base leading-7">
							Import Python's <code>json</code> package. <code>json.dumps()</code> converts a Python
							object to a JSON-formatted string; its final <code>s</code> means “string.” The opposite
							operation, <code>json.loads()</code>, parses a JSON string and returns a Python object.
						</p>
						<JsonFlowDiagram />
						<div className="mt-5 grid gap-4 sm:grid-cols-2">
							<InfoCard title="Serialize · dumps">
								Pass a dictionary, list, string, number, or boolean to <code>json.dumps()</code> to produce JSON text.
							</InfoCard>
							<InfoCard title="Deserialize · loads">
								Pass JSON text to <code>json.loads()</code> to get Python data back, such as a dictionary or list.
							</InfoCard>
						</div>
						<CodeBlock label="Convert in both directions">{`import json

data = {"name": "John", "age": 25}
json_data = json.dumps(data)
print(json_data)
# {"name": "John", "age": 25}

decoded_data = json.loads(json_data)
print(decoded_data)
# {'name': 'John', 'age': 25}
print(type(decoded_data))
# <class 'dict'>`}</CodeBlock>
						<p className="mt-4 text-sm leading-6">Python dictionary syntax can use single or double quotes for strings; JSON text requires double-quoted property names and string values.</p>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="python-nested-data-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">03 · Nested data</p>
							<h2 id="python-nested-data-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Serialize lists and nested dictionaries</h2>
						</div>
						<p className="mb-5 text-base leading-7">JSON supports nested structures, so a Python object containing lists and dictionaries can be serialized in one call.</p>
						<CodeBlock label="Nested Python object">{`import json

data = {
    "name": "John",
    "age": 25,
    "pets": ["Dog", "Cat"],
    "profile": {
        "job": "Engineer",
        "city": "New York"
    }
}

json_data = json.dumps(data)
print(json_data)
# {"name": "John", "age": 25, "pets": ["Dog", "Cat"], "profile": {"job": "Engineer", "city": "New York"}}`}</CodeBlock>
						<div className="mt-5 grid gap-4 sm:grid-cols-3">
							<InfoCard title="Dictionary">JSON objects become Python dictionaries, with keys mapped to values.</InfoCard>
							<InfoCard title="List">JSON arrays become Python lists and preserve item order.</InfoCard>
							<InfoCard title="Nested objects">Objects and arrays can contain other objects and arrays.</InfoCard>
						</div>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="python-json-files-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">04 · Read JSON files</p>
							<h2 id="python-json-files-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Use <code>json.load()</code> or read then parse</h2>
						</div>
						<p className="mb-5 text-base leading-7"><code>json.load()</code> accepts a file object and parses its JSON content directly.</p>
						<CodeBlock label="Short way · load from an open file">{`import json

with open("user.json", "r", encoding="utf-8") as json_file:
    json_file_content = json.load(json_file)

print(json_file_content)
# {'name': 'John', 'age': 25}`}</CodeBlock>
						<p className="my-5 text-base leading-7">You can also read the file as text first, then parse the text with <code>json.loads()</code>.</p>
						<CodeBlock label="Long way · read text, then loads">{`import json

with open("user.json", "r", encoding="utf-8") as json_file:
    file_contents = json_file.read()

parsed_json = json.loads(file_contents)
print(parsed_json)
# {'name': 'John', 'age': 25}`}</CodeBlock>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="python-write-json-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">05 · Write JSON files</p>
							<h2 id="python-write-json-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Write an object with <code>json.dump()</code></h2>
						</div>
						<p className="mb-5 text-base leading-7"><code>json.dump()</code> writes a Python object directly to an open file. It is the file-writing counterpart to <code>json.dumps()</code>, which returns JSON text.</p>
						<CodeBlock label="Write, then verify the file">{`import json

data = {"name": "John", "age": 30}

with open("data.json", "w", encoding="utf-8") as json_file:
    json.dump(data, json_file)

with open("data.json", "r", encoding="utf-8") as json_file:
    print(json_file.read())
# {"name": "John", "age": 30}`}</CodeBlock>
					</section>

					<section className="rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8" aria-labelledby="python-json-summary-title">
						<div className="mb-5">
							<p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005b6b]">06 · Quick reference</p>
							<h2 id="python-json-summary-title" className="mt-1 text-2xl font-bold text-[#071126] sm:text-3xl">Choose the right JSON function</h2>
						</div>
						<div className="overflow-x-auto rounded-2xl border border-[#d6e5e7]">
							<table className="w-full min-w-[560px] border-collapse text-left">
								<thead className="bg-[#0865c2] text-white">
									<tr><th scope="col" className="px-4 py-3">Method</th><th scope="col" className="px-4 py-3">Input</th><th scope="col" className="px-4 py-3">Result</th></tr>
								</thead>
								<tbody>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-mono font-bold">json.loads()</td><td className="px-4 py-3">JSON string</td><td className="px-4 py-3">Python object</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-mono font-bold">json.load()</td><td className="px-4 py-3">Open JSON file</td><td className="px-4 py-3">Python object</td></tr>
									<tr className="border-t border-[#d6e5e7]"><td className="px-4 py-3 font-mono font-bold">json.dumps()</td><td className="px-4 py-3">Python object</td><td className="px-4 py-3">JSON string</td></tr>
									<tr className="border-t border-[#d6e5e7] bg-[#f7fafa]"><td className="px-4 py-3 font-mono font-bold">json.dump()</td><td className="px-4 py-3">Python object + open file</td><td className="px-4 py-3">Writes JSON to file</td></tr>
								</tbody>
							</table>
						</div>
						<ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />The “s” variants, <code>loads()</code> and <code>dumps()</code>, work with JSON strings.</li>
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />The file variants, <code>load()</code> and <code>dump()</code>, work with open file objects.</li>
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />JSON is a common data format for REST APIs; parse responses before using their values in Python.</li>
							<li className="flex gap-3 rounded-xl bg-[#f7fafa] p-4"><Check size={17} className="mt-1 shrink-0 text-[#005b6b]" />Use descriptive variable names such as <code>decoded_data</code>, rather than shadowing Python's built-in <code>dict</code>.</li>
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
