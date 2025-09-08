import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import footerLinks from "../Api/footerLinks.json"; 

export default function Footer() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleSection = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <footer className="bg-white text-gray-300">
      <div className="container mx-auto px-6 py-10 grid bg-black grid-cols-1 md:grid-cols-5 gap-8">
        {footerLinks.map((section, index) => (
          <div key={index}>
            {/* Desktop View */}
            <h3 className="hidden md:block font-bold text-red-600 mb-4">
              {section.title}
            </h3>
            <ul className="hidden md:flex flex-col space-y-2">
              {section.links.map((link, i) => (
                <li key={i} className="hover:text-white cursor-pointer">
                  {link}
                </li>
              ))}
            </ul>

            {/* Mobile Accordion */}
            <div className="md:hidden border-b border-gray-700 py-3">
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => toggleSection(index)}
              >
                <h3 className="font-bold text-red-600">{section.title}</h3>
                {openIndex === index ? (
                  <ChevronUp className="text-red-600" />
                ) : (
                  <ChevronDown className="text-red-600" />
                )}
              </div>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? "max-h-60 opacity-100 mt-2" : "max-h-0 opacity-0"
                }`}
              >
                <ul className="flex flex-col space-y-2">
                  {section.links.map((link, i) => (
                    <li key={i} className="hover:text-white cursor-pointer">
                      {link}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t container mx-auto border-gray-700 py-4 text-center bg-black text-sm text-gray-300">
        © 2025 - JSW MG Motor Bhutan XYZ All rights Reserved
      </div>
    </footer>
  );
}
