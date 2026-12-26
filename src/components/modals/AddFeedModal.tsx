import { X } from 'lucide-react';
import { ReactNode } from 'react';
import { useEffect } from 'react';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

export default function Modal({ isOpen, onClose, title, children }: Props) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onclose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title" className="bg-surface border-border w-full max-w-lg rounded-2xl border p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 id="modal-title" className="text-xl font-semibold">
            {title}
          </h2>

          <button type="button" onClick={onClose} aria-label="Close modal" className="text-secondary hover:text-primary rounded-lg p-2 transition-colors">
            <X size={20} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
