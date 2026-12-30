import { cn } from "@/lib/utils/cn";

type Common = {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
  defaultValue?: string;
};

type Props = Common &
  (
    | ({ as?: "input" } & Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof Common>)
    | ({ as: "textarea" } & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, keyof Common>)
    | ({ as: "select"; options: readonly string[]; placeholder?: string } & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, keyof Common>)
  );

export function Field({ label, error, optional, className, ...props }: Props) {
  const id = `f-${props.name}`;
  const shared = {
    id,
    required: !optional,
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
    className: "field",
  };

  let control: React.ReactNode;
  if (props.as === "textarea") {
    const { as: _as, ...rest } = props;
    control = <textarea rows={5} {...rest} {...shared} />;
  } else if (props.as === "select") {
    const { as: _as, options, placeholder = "Choose one", defaultValue, ...rest } = props;
    control = (
      <select {...rest} {...shared} defaultValue={defaultValue ?? ""}>
        <option value="" disabled={!optional}>{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    );
  } else {
    const { as: _as, ...rest } = props;
    control = <input {...rest} {...shared} />;
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {optional && <span className="ml-1 font-normal text-ink">(optional)</span>}
      </label>
      {control}
      {error && (
        <p id={`${id}-error`} className="text-sm text-[#b23c0c]">{error}</p>
      )}
    </div>
  );
}
