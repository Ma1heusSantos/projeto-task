type Props = {
  type: string;
  id: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
};

export const Input = ({ type, id, placeholder, value, onChange }: Props) => {
  return (
    <input
      type={type}
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-gray-900 placeholder:text-gray-400"
    />
  );
};
