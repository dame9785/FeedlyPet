interface FormTitleProps {
  title: string;
  description?: string;
}

export default function FormTitle({ title, description }: FormTitleProps) {
  return (
    <div className="mb-8 text-center">
      <h1 className="text-text-primary text-3xl font-semibold tracking-tight">{title}</h1>

      {description && <p className="text-text-secondary mt-2 text-sm leading-relaxed">{description}</p>}
    </div>
  );
}
