import { X } from 'lucide-react';
import { ReactNode, createContext, useContext } from 'react';
import { cn } from '../../lib/cn';

interface ModalContextValue {
  onClose: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

function useModalContext() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('Modal compound components must be used within Modal.Root');
  }
  return context;
}

interface ModalRootProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

function ModalRoot({ isOpen, onClose, children, className }: ModalRootProps) {
  if (!isOpen) return null;

  return (
    <ModalContext.Provider value={{ onClose }}>
      <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 animate-fadeIn">
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />
        <div
          className={cn(
            'relative bg-[#0d1117] border border-[#243548] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slideUp',
            className
          )}
        >
          {children}
        </div>
      </div>
    </ModalContext.Provider>
  );
}

interface ModalHeaderProps {
  children: ReactNode;
  showClose?: boolean;
}

function ModalHeader({ children, showClose = true }: ModalHeaderProps) {
  const { onClose } = useModalContext();

  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-[#1e2d40] sticky top-0 bg-[#0d1117] z-10">
      <h2 className="text-base font-bold" style={{ fontFamily: 'Syne' }}>
        {children}
      </h2>
      {showClose && (
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#182030] border-none hover:bg-[#ff5f6d]/20 hover:text-[#ff5f6d] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

interface ModalContentProps {
  children: ReactNode;
  className?: string;
}

function ModalContent({ children, className }: ModalContentProps) {
  return <div className={cn('p-6', className)}>{children}</div>;
}

interface ModalFooterProps {
  children: ReactNode;
  className?: string;
}

function ModalFooter({ children, className }: ModalFooterProps) {
  return (
    <div className={cn('flex gap-2 justify-end px-6 py-4 border-t border-[#1e2d40] sticky bottom-0 bg-[#0d1117]', className)}>
      {children}
    </div>
  );
}

export const Modal = {
  Root: ModalRoot,
  Header: ModalHeader,
  Content: ModalContent,
  Footer: ModalFooter,
};
