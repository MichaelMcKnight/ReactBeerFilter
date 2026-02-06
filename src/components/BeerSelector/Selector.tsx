import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SelectorProps = {
  items: string[];
  value: string | null;
  onChange: (value: string) => void;
};

const Selector = ({ items, value, onChange }: SelectorProps) => {
  return (
    <div className="mb-12 max-w-3xl mx-auto">
      <Select value={value ?? undefined} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select a beer type" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Beers</SelectLabel>
            {items.map((item) => (
              <SelectItem key={item} value={item.toLowerCase()}>
                {item}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export default Selector;
