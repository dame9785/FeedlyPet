import { PawPrint } from 'lucide-react';
import type { ReactNode } from 'react';

interface AppBackgroundProps {
  children: ReactNode;
}

export default function AppBackground({ children }: AppBackgroundProps) {
  return (
    <div className="bg-background relative min-h-screen overflow-hidden">
      {/* Background glow */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-primary/10 absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full blur-[120px]" />
        <div className="bg-primary/10 absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full blur-[120px]" />
      </div>

      {/* Decorative curves */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="border-primary/10 absolute top-20 -left-20 h-80 w-[600px] -rotate-12 rounded-[50%] border" />

        <div className="border-primary/10 absolute -right-20 -bottom-20 h-80 w-[600px] -rotate-12 rounded-[50%] border" />
      </div>

      {/* Paw prints */}
      <div aria-hidden="true" className="text-primary pointer-events-none fixed inset-0 overflow-hidden">
        <PawPrint className="absolute top-[20%] left-[9%] h-16 w-16 -rotate-20 opacity-[0.12]" />
        <PawPrint className="absolute top-[6%] left-[31%] h-9 w-9 rotate-15 opacity-[0.10]" />
        <PawPrint className="absolute top-[9%] right-[8%] h-16 w-16 rotate-20 opacity-[0.12]" />
        <PawPrint className="absolute top-[18%] right-[16%] h-10 w-10 -rotate-15 opacity-[0.10]" />
        <PawPrint className="absolute top-[52%] left-[20%] h-10 w-10 rotate-15 opacity-[0.10]" />
        <PawPrint className="absolute top-[54%] right-[8%] h-16 w-16 -rotate-20 opacity-[0.12]" />
        <PawPrint className="absolute bottom-[18%] left-[9%] h-16 w-16 rotate-20 opacity-[0.12]" />
        <PawPrint className="absolute bottom-[10%] left-[21%] h-10 w-10 -rotate-15 opacity-[0.10]" />
        <PawPrint className="absolute right-[17%] bottom-[12%] h-14 w-14 rotate-15 opacity-[0.12]" />
      </div>

      {/* Application content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
