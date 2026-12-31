import type { FormEventHandler, MouseEventHandler, ReactNode } from "react";

interface SearchPanelProps {
  title: ReactNode;
  inputLabel: string;
  submitLabel?: string;
  searchIcon: ReactNode;
  close?: { icon: ReactNode; label: string; onClick: MouseEventHandler<HTMLButtonElement> };
  pageTitle?: boolean;
  heading?: "h1" | "h2";
  placeholder?: string;
  inputId?: string;
  value?: string;
  onChange?: (query: string) => void;
  onSubmit?: FormEventHandler<HTMLFormElement>;
  action?: string;
  className?: string;
}

// CDS cf/search-panel and csw/search/panel, with shared/search/field.
// Keep the semantic heading level independent of the page-title treatment.
export function SearchPanel({
  title, inputLabel, submitLabel = inputLabel, searchIcon, close, pageTitle,
  heading = "h2", placeholder, inputId, value, onChange, onSubmit, action, className = "",
}: SearchPanelProps) {
  const Heading = pageTitle ? "h1" : heading;
  return (
    <section className={`cds-search-panel ${className}`} data-page-title={pageTitle || undefined}>
      <div className="croucher_container">
        <div className="cds-search-row">
          <Heading className="cds-search-heading">{title}</Heading>
          {close && (
            <button type="button" aria-label={close.label} onClick={close.onClick}>
              {close.icon}
            </button>
          )}
        </div>
        <form role="search" aria-label={inputLabel} onSubmit={onSubmit} action={action}>
          <input
            id={inputId}
            aria-label={inputLabel}
            placeholder={placeholder}
            type="text"
            name="q"
            value={value}
            onChange={onChange && ((event) => onChange(event.target.value))}
          />
          <button type="submit" aria-label={submitLabel}>{searchIcon}</button>
        </form>
      </div>
    </section>
  );
}
