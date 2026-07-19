import { ChangeEvent, useId } from 'react';

export function DateField({ label, value, error, onChange }: { label: string; value: string | null; error?: string; onChange(value: string | null): void }) {
  const id = useId(); const errorId = `${id}-error`;
  return <div style={{ display: 'grid', gap: 6 }}><label htmlFor={id} style={{ font: '600 14px/18px system-ui', color: '#1d1d1f' }}>{label}</label><input id={id} type="date" value={value ?? ''} onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value || null)} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} style={{ boxSizing: 'border-box', width: '100%', minHeight: 48, padding: '10px 13px', border: `1px solid ${error ? '#b42318' : '#e0e0e0'}`, borderRadius: 11, background: '#fff', color: '#1d1d1f', font: '400 17px/25px system-ui' }} />{error ? <span id={errorId} role="alert" style={{ color: '#b42318', font: '400 14px/20px system-ui' }}>{error}</span> : null}</div>;
}
