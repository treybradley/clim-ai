import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

type SelectOption = { label: string; value: string };

type SelectMenuProps = {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  label?: string;
};

export function SelectMenu({
  value,
  options,
  onChange,
  label = "Select an option",
}: SelectMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const selected = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={menuRef} className={`relative ${open ? "z-50" : ""}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="flex min-w-[180px] items-center justify-between gap-4 rounded-lg border border-white/70 bg-white/70 px-3 py-2 text-left text-[12px] font-semibold text-[#526d7e] shadow-sm backdrop-blur-sm hover:border-[#a9bfce]"
      >
        <span>{selected?.label}</span>
        <ChevronDown className={`size-3 text-[#8198a5] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          role="listbox"
          aria-label={label}
          className="absolute right-0 z-50 mt-2 min-w-full overflow-hidden rounded-lg border border-white/80 bg-white/90 p-1 shadow-[0_16px_36px_rgba(20,40,59,.14)] backdrop-blur-md"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between gap-4 rounded-md px-3 py-2 text-left text-[12px] text-[#526d7e] hover:bg-[#f3f8fa] hover:text-[#14283b]"
            >
              {option.label}
              {option.value === value && <Check className="size-3.5 text-[#2778bc]" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
