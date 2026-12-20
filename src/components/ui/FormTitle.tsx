interface FormTitleProps {
  title: string;
  description?: string;
}

export default function FormTitle({ title, description }: FormTitleProps) {
  return (
    <div className="mb-8 text-center">
      <h1 className="text-heading-xl font-bold">{title}</h1>
      {description && <p className="text-base">{description}</p>}
    </div>
  );
}
