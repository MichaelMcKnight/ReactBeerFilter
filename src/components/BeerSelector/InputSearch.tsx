import { useState, useEffect } from "react";
import { Input } from "../ui/input";

type InputSearchProps = {
  value: string;
  onChange: (next: string) => void;
  delay: number;
};

const InputSearch = ({ value, onChange, delay = 500 }: InputSearchProps) => {
  const [localValue, setLocalValue] = useState<string>(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    const id = window.setTimeout(() => onChange(localValue), delay);
    return () => window.clearTimeout(id);
  }, [localValue, delay, onChange]);

  return (
    <Input
      className="max-w-3xl mx-auto my-4"
      placeholder="Search beers..."
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
    />
  );
};

export default InputSearch;
