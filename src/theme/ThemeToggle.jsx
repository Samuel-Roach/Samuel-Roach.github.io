import { useTheme } from './ThemeContext';

const OPTIONS = [
  { key: 'light', label: 'Light' },
  { key: 'dark', label: 'Dark' },
  { key: 'system', label: 'Auto' },
];

export default function ThemeToggle() {
  const { mode, setThemeMode } = useTheme();
  return (
    <div className="theme-toggle" role="group" aria-label="Color theme">
      {OPTIONS.map((opt) => (
        <button
          key={opt.key}
          type="button"
          aria-pressed={mode === opt.key}
          onClick={() => setThemeMode(opt.key)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
