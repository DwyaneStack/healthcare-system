interface LoadingProps {
  className?: string;
}
export default function Loading({ className }: LoadingProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="w-6 h-6 md:w-8 md:h-8 border-3 border-teal-400 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}