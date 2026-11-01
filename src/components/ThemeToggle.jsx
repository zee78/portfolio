"use client";

import { Check, ChevronDown, Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const storageKey = "portfolio-theme";
const themeOptions = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(preference) {
  const resolvedTheme = preference === "system" ? getSystemTheme() : preference;
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
}

export default function ThemeToggle({ mobile = false }) {
  const [preference, setPreference] = useState("system");
  const controlRef = useRef(null);

  useEffect(() => {
    const savedPreference = window.localStorage.getItem(storageKey);
    const initialPreference = ["light", "dark", "system"].includes(savedPreference)
      ? savedPreference
      : "system";
    setPreference(initialPreference);
    applyTheme(initialPreference);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = () => {
      if (window.localStorage.getItem(storageKey) !== "light" && window.localStorage.getItem(storageKey) !== "dark") {
        applyTheme("system");
      }
    };
    const handleThemeChange = (event) => {
      setPreference(event.detail);
      applyTheme(event.detail);
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    window.addEventListener("portfolio-theme-change", handleThemeChange);
    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
      window.removeEventListener("portfolio-theme-change", handleThemeChange);
    };
  }, []);

  function selectTheme(nextPreference) {
    window.localStorage.setItem(storageKey, nextPreference);
    setPreference(nextPreference);
    applyTheme(nextPreference);
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: nextPreference }));
    controlRef.current?.removeAttribute("open");
  }

  const currentOption = themeOptions.find((option) => option.value === preference) || themeOptions[2];
  const CurrentIcon = currentOption.Icon;

  return (
    <details ref={controlRef} className={`theme-control${mobile ? " theme-control-mobile" : ""}`}>
      <summary aria-label={`Theme: ${currentOption.label}. Choose light, dark, or system theme.`}>
        <CurrentIcon aria-hidden="true" size={16} />
        <span className="theme-control-label">{currentOption.label}</span>
        <ChevronDown aria-hidden="true" className="theme-control-chevron" size={14} />
      </summary>
      <div className="theme-menu" role="group" aria-label="Color theme">
        {themeOptions.map(({ value, label, Icon }) => (
          <button type="button" key={value} className={preference === value ? "is-active" : ""} aria-pressed={preference === value} onClick={() => selectTheme(value)}>
            <Icon aria-hidden="true" size={15} />
            <span>{label}</span>
            {preference === value && <Check aria-hidden="true" size={14} />}
          </button>
        ))}
      </div>
      <span className="sr-only" aria-live="polite">Theme set to {currentOption.label}</span>
    </details>
  );
}
