import { useState, useRef, isValidElement } from "react";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

// Matches the duration-500 collapse/expand transition below (plus a small buffer)
const ANIMATION_MS = 550;

export default function CourseModules({ modules }) {
  const [openSection, setOpenSection] = useState(null);
  const headerRefs = useRef([]);
  const pinFrame = useRef(null);

  // Keep the clicked header fixed on screen while a module above it collapses,
  // so the page doesn't appear to jump down.
  const pinHeader = (index) => {
    const header = headerRefs.current[index];
    if (!header) return;
    cancelAnimationFrame(pinFrame.current);
    const startTop = header.getBoundingClientRect().top;
    let start = null;
    const step = (now) => {
      start ??= now;
      const drift = header.getBoundingClientRect().top - startTop;
      if (Math.abs(drift) > 0.5) window.scrollBy(0, drift);
      if (now - start < ANIMATION_MS) pinFrame.current = requestAnimationFrame(step);
    };
    pinFrame.current = requestAnimationFrame(step);
  };

  const toggleSection = (index) => {
    pinHeader(index);
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <div className="flex flex-col gap-3">
      {modules.map((module, index) => (
        <div key={index} className="rounded-xl overflow-hidden border border-gray-200">
          <div
            ref={(el) => (headerRefs.current[index] = el)}
            onClick={() => toggleSection(index)}
            className={`w-full px-6 py-4 flex items-center justify-between transition-all duration-300 cursor-pointer ${
              openSection === index
                ? "bg-[#1775EE] text-white font-semibold"
                : "bg-[#EBF5FD] hover:bg-blue-50 font-normal"
            }`}
          >
            <span className="text-left">{module.title}</span>
            {openSection === index
              ? <ChevronUp className="w-5 h-5 shrink-0" />
              : <ChevronDown className="w-5 h-5 shrink-0" />}
          </div>

          <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
            openSection === index && module.items.length > 0
              ? "max-h-1000 opacity-100"
              : "max-h-0 opacity-0"
          }`}>
            {module.resource && (
              <div className="px-6 pt-4 bg-[#EFF6FF]">
                <a
                  href={module.resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[132px] items-stretch justify-between gap-5 rounded-2xl border border-[#8bc0d0] bg-white px-5 py-5 text-[#005b6b] shadow-[0_8px_20px_rgba(0,91,107,0.08)] transition hover:-translate-y-0.5 hover:border-[#1775ee] hover:shadow-[0_12px_24px_rgba(23,117,238,0.12)]"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-bold">{module.resource.number}</span>
                    <span className="mt-5 block text-lg font-bold leading-snug sm:text-xl">{module.resource.title}</span>
                    {module.resource.summary && (
                      <span className="mt-3 block text-sm leading-6 text-[#66738d]">{module.resource.summary}</span>
                    )}
                    {module.resource.source && (
                      <span className="mt-4 flex items-center gap-2 text-sm font-medium text-[#66809d]">
                        <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full border border-[#8b9bb0] text-[10px]">i</span>
                        Resource: {module.resource.source}
                      </span>
                    )}
                  </span>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center self-start rounded-xl bg-[#1775ee] text-white sm:h-14 sm:w-14">
                    <ExternalLink size={22} />
                  </span>
                </a>
              </div>
            )}
            <ul className="flex flex-col gap-2 px-6 py-4 bg-[#EFF6FF]">
              {module.items.map((item, itemIndex) => (
                <li key={itemIndex} className="text-sm text-gray-700">
                  {typeof item === "string" || isValidElement(item) ? item : (
                    <div>
                      <p className="font-medium">{item.subTitle}</p>
                      <ul className="ml-4 mt-1 flex flex-col gap-1">
                        {item.items.map((subItem, subIndex) => (
                          <li key={subIndex} className="text-sm">{subItem}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}