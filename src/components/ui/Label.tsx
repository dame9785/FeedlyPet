
import type { LabelHTMLAttributes } from "react";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export default function Label({className = "",...props}: LabelProps) {
  return (
    <label className={`block text-sm font-medium text-text-secondary ${className}`}{...props}/>
  );
}
