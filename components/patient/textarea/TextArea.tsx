interface InputProps {
  className?: string;
  label?: string;
  placeholder?: string;
  value?: any;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}
export default function TextArea({
  className,
  label,
  placeholder,
  value,
  onChange,
}: InputProps) {
  return (
    <div className={`${className}`}>
      <span className="font-medium">{label}</span>
      <textarea
        suppressHydrationWarning
        className="w-full bg-gray-200 p-2 px-3 rounded-md mt-1 outline-none focus:ring-2 focus:ring-teal-400 transition duration-300"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
}
