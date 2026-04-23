'use client';

import { useState } from 'react';

type FilterSection = {
  id: string;
  title: string;
  icon: string;
  children: React.ReactNode;
};

type FilterAccordionProps = {
  sections: FilterSection[];
  defaultOpenId?: string;
  onClearAll?: () => void;
};

export function FilterAccordion({ sections, defaultOpenId, onClearAll }: FilterAccordionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(defaultOpenId || sections[0]?.id || null);

  const toggleSection = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="rounded-lg bg-white shadow">
      {sections.map((section) => (
        <div key={section.id} className="border-b border-gray-200 last:border-b-0">
          <button
            onClick={() => toggleSection(section.id)}
            className="flex w-full items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">{section.icon}</span>
              <h3 className="font-bold text-gray-900">{section.title}</h3>
            </div>
            <span
              className={`text-xl transition-transform duration-200 ${
                expandedId === section.id ? 'rotate-180' : ''
              }`}
            >
              ▼
            </span>
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              expandedId === section.id ? 'max-h-96' : 'max-h-0'
            }`}
          >
            <div className="space-y-2 border-t border-gray-100 px-6 py-4">
              {section.children}
            </div>
          </div>
        </div>
      ))}

      {onClearAll && (
        <button
          onClick={onClearAll}
          className="w-full py-4 text-center font-semibold text-red-500 hover:bg-red-50 transition-colors border-t border-gray-200"
        >
          ✕ Xóa Tất Cả Lọc
        </button>
      )}
    </div>
  );
}
