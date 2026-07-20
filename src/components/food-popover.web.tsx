import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CATEGORY_LABEL, LOCATION_LABEL } from '@/constants/app';
import { Food } from '@/types/models';
import { expirationLevel, expirationStatusText } from '@/utils/date';
import { AnchorRect } from './food-popover-types';

export function FoodPopover({ visible, food, anchor, describedBy, onMouseEnter, onMouseLeave, onClose }: { visible: boolean; food: Food; anchor: AnchorRect | null; describedBy: string; onMouseEnter(): void; onMouseLeave(): void; onClose(): void }) {
  useEffect(() => { if (!visible) return; const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); }; document.addEventListener('keydown', escape); return () => document.removeEventListener('keydown', escape); }, [visible, onClose]);
  if (!visible || !anchor || typeof document === 'undefined') return null;
  const width = Math.min(280, window.innerWidth - 24);
  const estimatedHeight = 250;
  const left = Math.max(12, Math.min(anchor.left + anchor.width / 2 - width / 2, window.innerWidth - width - 12));
  const below = anchor.top + anchor.height + 10;
  const top = below + estimatedHeight <= window.innerHeight - 12 ? below : Math.max(12, anchor.top - estimatedHeight - 10);
  const amount = food.packageAmount !== null && food.packageUnit ? `${food.packageAmount}${food.packageUnit}` : null;
  const level = expirationLevel(food.expirationDate);
  const urgent = level === 'expired' || level === 'today' || level === 'urgent';
  return createPortal(<div id={describedBy} role="tooltip" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} style={{ position: 'fixed', zIndex: 1200, left, top, width, maxHeight: 'min(320px,calc(100vh - 24px))', overflow: 'auto', boxSizing: 'border-box', padding: 12, border: '1px solid #e0e0e0', borderRadius: 11, background: '#1d1d1f', color: '#fff' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span aria-hidden="true" className="food-emoji" style={{ fontSize: 34 }}>{food.icon}</span><strong style={{ font: '600 17px/22px Pretendard, sans-serif' }}>{food.name}</strong></div>
    <div style={{ ...line, marginTop: 8, color: urgent ? '#ffb4a9' : '#8fd3a9', fontWeight: 700 }}>유통기한 상태: {expirationStatusText(food.expirationDate)}</div>
    <div style={line}>{CATEGORY_LABEL[food.category]} · 수량 {food.quantity}</div><div style={line}>{LOCATION_LABEL[food.location]}</div>
    {amount ? <div style={line}>포장 용량 {amount}</div> : null}{food.purchaseDate ? <div style={line}>구입일 {food.purchaseDate}</div> : null}{food.expirationDate ? <div style={line}>유통기한 {food.expirationDate}</div> : null}{food.memo ? <div style={line}>메모 {food.memo}</div> : null}
  </div>, document.body);
}
const line = { marginTop: 3, color: '#d7d9dc', font: '400 14px/20px Pretendard, sans-serif' } as const;
