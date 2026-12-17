interface FormTitleProps {
  title: string;
  description?: string;
}

export default function FormTitle({ title, description }: FormTitleProps) {
  return (
    <div className="mb-8 text-center">
      <h1 className="text-text-primary text-3xl font-semibold tracking-tight">{title}</h1>

      {description && <p className="text-text-secondary text-m mt-2 leading-relaxed">{description}</p>}
    </div>
  );
}
