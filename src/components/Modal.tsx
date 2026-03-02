import { X } from 'lucide-react';
import { ReactNode } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({ isOpen, onClose, title, children, footer }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 animate-fadeIn">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-[#0d1117] border border-[#243548] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slideUp">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1e2d40] sticky top-0 bg-[#0d1117] z-10">
          <h2 className="text-base font-bold" style={{ fontFamily: 'Syne' }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#182030] border-none hover:bg-[#ff5f6d]/20 hover:text-[#ff5f6d] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
        {footer && (
          <div className="flex gap-2 justify-end px-6 py-4 border-t border-[#1e2d40] sticky bottom-0 bg-[#0d1117]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
