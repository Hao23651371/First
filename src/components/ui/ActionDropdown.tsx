import { useState, useRef, useEffect } from 'react';

interface DropdownAction {
  label: string;
  icon?: string;
  action: () => void;
  className?: string;
}

interface ActionDropdownProps {
  actions: DropdownAction[];
}

export function ActionDropdown({ actions }: ActionDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleActionClick = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="text-[#2a8f76] hover:text-[#227861] hover:bg-[#f0f5f3] rounded p-1 transition-colors"
        title="Thao tác"
      >
        ···
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-40 rounded-lg bg-white shadow-lg border border-[#e2f1ed] py-1 z-50">
          {actions.map((action, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleActionClick(action.action)}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-[#f0f5f3] transition-colors flex items-center gap-2 ${
                action.className || 'text-[#365f56]'
              }`}
            >
              {action.icon && <span>{action.icon}</span>}
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
