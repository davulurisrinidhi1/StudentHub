import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const getStyleAndIcon = () => {
    switch (type) {
      case 'success':
        return {
          bgColor: 'var(--bg-secondary)',
          borderColor: 'var(--accent-emerald)',
          textColor: 'var(--accent-emerald)',
          icon: <CheckCircle2 size={20} style={{ color: 'var(--accent-emerald)' }} />
        };
      case 'error':
        return {
          bgColor: 'var(--bg-secondary)',
          borderColor: 'var(--accent-rose)',
          textColor: 'var(--accent-rose)',
          icon: <XCircle size={20} style={{ color: 'var(--accent-rose)' }} />
        };
      case 'warning':
        return {
          bgColor: 'var(--bg-secondary)',
          borderColor: 'var(--accent-amber)',
          textColor: 'var(--accent-amber)',
          icon: <AlertTriangle size={20} style={{ color: 'var(--accent-amber)' }} />
        };
      default:
        return {
          bgColor: 'var(--bg-secondary)',
          borderColor: 'var(--border-color)',
          textColor: 'var(--text-primary)',
          icon: <CheckCircle2 size={20} style={{ color: 'var(--text-primary)' }} />
        };
    }
  };

  const { bgColor, borderColor, textColor, icon } = getStyleAndIcon();

  return (
    <div
      className="animate-slide-in"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        borderRadius: '8px',
        border: '1px solid',
        borderLeftWidth: '4px',
        backgroundColor: bgColor,
        borderLeftColor: borderColor,
        borderTopColor: 'var(--border-color)',
        borderRightColor: 'var(--border-color)',
        borderBottomColor: 'var(--border-color)',
        boxShadow: 'var(--shadow-lg)',
        animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}
    >
      {icon}
      <span style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-primary)' }}>{message}</span>
      <button
        onClick={onClose}
        style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
      >
        <X size={16} style={{ color: 'var(--text-muted)' }} />
      </button>
    </div>
  );
};

export default Toast;
