interface Props {
  subtitle?: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
}: Props) {
  return (
    <div className="max-w-3xl text-center mx-auto space-y-4">
      {subtitle && (
        <p className="uppercase tracking-[0.4em] text-sm text-amber-700">
          {subtitle}
        </p>
      )}

      <h2 className="text-4xl md:text-6xl font-bold">
        {title}
      </h2>

      {description && (
        <p className="text-lg text-stone-600 leading-8">
          {description}
        </p>
      )}
    </div>
  );
}