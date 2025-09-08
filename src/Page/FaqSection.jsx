import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import faqs from "../Api/faqs.json";

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="bg-white">
            <div className="w-full container bg-white mx-auto px-4 py-10">
                <h2 className="text-2xl md:text-3xl font-bold text-center text-red-600 mb-8">
                    Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-b border-gray-200 pb-4 cursor-pointer"
                            onClick={() => toggleFAQ(index)}
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-base md:text-lg text-gray-900">
                                    {faq.question}
                                </h3>
                                {openIndex === index ? (<ChevronUp className="text-red-600" />) : (<ChevronDown className="text-red-600" />)}
                            </div>
                            <div
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <p className="text-gray-600 text-sm md:text-base">{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
