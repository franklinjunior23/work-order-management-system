import React, { useState, useRef, useEffect } from "react";
import { ChevronDownIcon } from "lucide-react";

export interface SelectOption<T = string | number> {
  value: T;
  label?: string;
  icon?: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
}

interface IconSelectProps<T = string | number | null> {
  options: SelectOption<T>[];
  value?: T | null;
  onChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
  label?: string;
  error?: string;
}

export const Select = <T extends string | number | null>({
  options,
  value,
  onChange,
  disabled = false,
  className = "",
  label,
  error,
}: IconSelectProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const selectRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setHighlightedIndex((prev) => {
            const nextIndex = prev + 1;
            return nextIndex >= options.length ? 0 : nextIndex;
          });
          break;
        case "ArrowUp":
          e.preventDefault();
          setHighlightedIndex((prev) => {
            const prevIndex = prev - 1;
            return prevIndex < 0 ? options.length - 1 : prevIndex;
          });
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          if (highlightedIndex >= 0 && highlightedIndex < options.length) {
            const selectedOption = options[highlightedIndex];
            if (!selectedOption.disabled) {
              onChange(selectedOption.value);
              setIsOpen(false);
              setHighlightedIndex(-1);
            }
          }
          break;
        case "Escape":
          setIsOpen(false);
          setHighlightedIndex(-1);
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, highlightedIndex, options, onChange]);

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
      setHighlightedIndex(-1);
    }
  };

  const handleOptionClick = (option: SelectOption<T>) => {
    if (!option.disabled) {
      onChange(option.value);
      setIsOpen(false);
      setHighlightedIndex(-1);
    }
  };

  return (
    <div ref={selectRef} className={`relative inline-block ${className}`}>
      {label && (
        <label className="block mb-1  font-medium text-gray-700">{label}</label>
      )}
      <button
        type="button"
        onClick={toggleDropdown}
        disabled={disabled}
        className={`
            relative px-2 py-0.5 bg-white border border-gray-300 rounded-lg s
            cursor-pointer 
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            hover:border-gray-400
            transition-colors duration-200
            ${disabled ? "opacity-50 cursor-not-allowed bg-gray-50" : ""}
            ${isOpen ? "ring-2 ring-blue-500 border-blue-500" : ""}
            ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                : ""
            }
          `}
      >
        <span className="flex items-center gap-1.5">
          {selectedOption?.icon ? (
            <selectedOption.icon className={`size-5 text-gray-700`} />
          ) : (
            <div className={`text-gray-700`}>{selectedOption?.label}</div>
          )}
          <ChevronDownIcon
            className={`w-3 h-3 text-gray-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg min-w-max">
          <ul className="py-1" role="listbox">
            {options.map((option, index) => {
              const isHighlighted = index === highlightedIndex;
              const isSelected = option.value === value;

              return (
                <li key={String(option.value)}>
                  <button
                    onClick={() => handleOptionClick(option)}
                    className={`
                        w-full px-3 py-2 text-left
                        flex items-center gap-2
                        transition-colors duration-150
                        ${
                          isSelected
                            ? "bg-blue-50 text-blue-700"
                            : isHighlighted
                            ? "bg-gray-100 text-gray-900"
                            : "text-gray-700 hover:bg-gray-50"
                        }
                        ${
                          option.disabled
                            ? "opacity-50 cursor-not-allowed"
                            : "cursor-pointer"
                        }
                      `}
                    role="option"
                    aria-selected={isSelected}
                    disabled={option.disabled}
                  >
                    {option.icon && <option.icon className={`size-4.5`} />}
                    {option?.label && (
                      <span className="truncate text-sm">{option.label}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};
