interface InputProps {
  className?: string;
  label?: string;
  type?: string;
  placeholder?: string;
  value?: any;
  required?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function Input({
  className,
  label,
  type,
  placeholder,
  value,
  required,
  onChange,
}: InputProps) {
  return (
    <div className={`${className}`}>
      <span className="font-medium">{label}</span>
      <input
        suppressHydrationWarning
        className="w-full bg-gray-200 p-2 px-3 rounded-md mt-1 outline-none focus:ring-2 focus:ring-teal-400 transition duration-300"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
}
