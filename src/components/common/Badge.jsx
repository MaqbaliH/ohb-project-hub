const VARIANTS = {
  Green: { bg: '#ECFDF5', color: '#059669', border: '#A7F3D0' },
  Amber: { bg: '#FFFBEB', color: '#D97706', border: '#FDE68A' },
  Red: { bg: '#FEF2F2', color: '#DC2626', border: '#FECACA' },
  teal: { bg: '#F0FDFA', color: '#2E7175', border: '#99F6E4' },
  gray: { bg: '#F3F4F6', color: '#4B5563', border: '#E5E7EB' },
  gold: { bg: '#FFF2CB', color: '#92400E', border: '#FDE68A' },
};

export default function Badge({ children, variant = 'gray', dot, size = 'sm' }) {
  const v = VARIANTS[variant] || VARIANTS.gray;
  const fontSize = size === 'xs' ? 10 : size === 'sm' ? 11 : 13;
  const padding = size === 'xs' ? '1px 6px' : size === 'sm' ? '2px 8px' : '4px 12px';

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding,
      borderRadius: 9999,
      background: v.bg,
      color: v.color,
      border: `1px solid ${v.border}`,
      fontSize,
      fontWeight: 500,
      lineHeight: 1.4,
      whiteSpace: 'nowrap',
    }}>
      {dot && (
        <span style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: v.color,
          flexShrink: 0,
        }} />
      )}
      {children}
    </span>
  );
}
