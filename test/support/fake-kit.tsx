// A stand-in for core's UI kit (api.ui), with core's markup and none of its
// classes. Each element carries `data-kit` naming the component, and a
// Button its `data-variant`, so a test can tell a kit control from a
// hand-rolled one.

import * as React from "react";
import type {
  BadgeProps,
  ButtonProps,
  FieldProps,
  ListProps,
  ListRowProps,
  SectionProps,
  SegmentedControlProps,
  TabsProps,
  TextAreaProps,
  TextInputProps,
  UIKit,
  UITokens,
} from "../../src/safelight";

function Button({ variant = "secondary", size = "md", active = false, full = false, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      data-kit="Button"
      data-variant={active ? "active" : variant}
      data-size={size}
      data-full={full || undefined}
      {...rest}
    />
  );
}

function TextInput({ value, onChange, ...rest }: TextInputProps) {
  return <input data-kit="TextInput" value={value} onChange={(e) => onChange(e.target.value)} spellCheck={false} {...rest} />;
}

function TextArea({ value, onChange, mono = false, rows = 4, ...rest }: TextAreaProps) {
  return (
    <textarea
      data-kit="TextArea"
      data-mono={mono || undefined}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      spellCheck={false}
      {...rest}
    />
  );
}

function SegmentedControl({ value, onChange, options, size = "md" }: SegmentedControlProps) {
  return (
    <div data-kit="SegmentedControl" data-size={size}>
      {options.map((o) => (
        <button key={o.value} type="button" title={o.title} aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Tabs({ value, onChange, tabs, ariaLabel, right }: TabsProps) {
  return (
    <div data-kit="Tabs">
      <div role="tablist" aria-label={ariaLabel}>
        {tabs.map((t) => (
          <button key={t.value} type="button" role="tab" title={t.title} aria-selected={value === t.value} onClick={() => onChange(t.value)}>
            {t.label}
          </button>
        ))}
      </div>
      {right}
    </div>
  );
}

function List({ children, ariaLabel }: ListProps) {
  return (
    <ol data-kit="List" aria-label={ariaLabel}>
      {children}
    </ol>
  );
}

function ListRow({
  label,
  detail,
  subtitle,
  indent = 0,
  leading,
  selected = false,
  current = false,
  actions,
  visible,
  dimmed,
  onToggleVisible,
  onRename,
  renaming,
  onRenamingChange,
  onRemove,
  removeLabel,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: ListRowProps) {
  return (
    <li data-kit="ListRow" data-indent={indent || undefined} data-selected={selected || current || undefined}>
      <button type="button" aria-current={selected || current ? "true" : undefined} {...rest}>
        {leading}
        <span>{label}</span>
        {detail != null && <span data-kit-part="detail">{detail}</span>}
        {subtitle != null && <span data-kit-part="subtitle">{subtitle}</span>}
      </button>
      {actions?.map((a) => (
        <button
          key={a.label}
          type="button"
          data-kit-part="action"
          aria-label={a.icon != null ? a.label : undefined}
          title={a.title ?? a.label}
          onClick={a.onClick}
        >
          {a.icon ?? a.label}
        </button>
      ))}
    </li>
  );
}

function Field({ label, hint, children }: FieldProps) {
  return (
    <div data-kit="Field">
      {label != null && <span data-kit-part="label">{label}</span>}
      {children}
      {hint != null && <p data-kit-part="hint">{hint}</p>}
    </div>
  );
}

function Section({ title, right, children }: SectionProps) {
  return (
    <div data-kit="Section">
      <div data-kit-part="header">
        <span data-kit-part="title">{title}</span>
        {right}
      </div>
      {children}
    </div>
  );
}

function Badge({ children, color }: BadgeProps) {
  return (
    <span data-kit="Badge" style={color ? { background: color } : undefined}>
      {children}
    </span>
  );
}

export type FakeKit = Pick<
  UIKit,
  "Button" | "TextInput" | "TextArea" | "SegmentedControl" | "Tabs" | "List" | "ListRow" | "Field" | "Section" | "Badge" | "tokens"
>;

export function fakeKit(tokens: UITokens): FakeKit {
  return { Button, TextInput, TextArea, SegmentedControl, Tabs, List, ListRow, Field, Section, Badge, tokens };
}
