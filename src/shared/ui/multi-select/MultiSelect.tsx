"use client";

import { useState, useRef, useEffect } from "react";
import * as styles from "./MultiSelect.css";

interface MultiSelectProps {
  value: string[];
  onChange: (value: string[]) => void;
  options: readonly string[];
  placeholder?: string;
  allowCustom?: boolean;
  customPlaceholder?: string;
}

export function MultiSelect({
  value,
  onChange,
  options,
  placeholder = "선택하세요",
  allowCustom = false,
  customPlaceholder = "커스텀 태그 입력",
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customInput, setCustomInput] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = (option: string) => {
    if (value.includes(option)) {
      onChange(value.filter((v) => v !== option));
    } else {
      onChange([...value, option]);
    }
  };

  const handleRemove = (option: string) => {
    onChange(value.filter((v) => v !== option));
  };

  const handleAddCustom = () => {
    if (customInput.trim() && !value.includes(customInput.trim())) {
      onChange([...value, customInput.trim()]);
      setCustomInput("");
    }
  };

  return (
    <div ref={containerRef} className={styles.container}>
      {value.length > 0 && (
        <div className={styles.selectedTags}>
          {value.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => handleRemove(tag)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
      >
        {placeholder}
        <span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`}>
          ▼
        </span>
      </button>
      {isOpen && (
        <div className={styles.dropdown}>
          {allowCustom && (
            <>
              <div className={styles.customInput}>
                <input
                  type="text"
                  className={styles.inputField}
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder={customPlaceholder}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustom();
                    }
                  }}
                />
                <button
                  type="button"
                  className={styles.addButton}
                  onClick={handleAddCustom}
                >
                  추가
                </button>
              </div>
              <div className={styles.divider}>추천 태그</div>
            </>
          )}
          {options.map((option) => (
            <div
              key={option}
              className={`${styles.item} ${
                value.includes(option) ? styles.itemSelected : ""
              }`}
              onClick={() => handleToggle(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
