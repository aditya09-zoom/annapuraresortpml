import { FaChevronDown } from "react-icons/fa";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: readonly FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {items.map((item) => (
        <details
          key={item.question}
          className="faq-details resort-panel group hover:border-[var(--teal)] transition-colors duration-300"
        >
          <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--navy)] hover:text-[var(--teal)] transition-colors">
            <span>{item.question}</span>
            <FaChevronDown
              className="w-4 h-4 text-[var(--teal)] shrink-0 transition-transform duration-300 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="px-6 pb-5 pt-3 text-[var(--slate)] text-base leading-relaxed border-t border-[var(--sand-border)]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
