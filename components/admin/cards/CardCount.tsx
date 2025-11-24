interface CardCountProps {
    label?: string;
    count?: any;
}
export default function CardCount({label, count}: CardCountProps) {
  return (
    <div className="border border-gray-300 bg-white rounded-md p-5 shadow-md">
      <h1 className="text-lg font-semibold">{label}</h1>
      <p className="text-xl">{count}</p>
    </div>
  );
}
