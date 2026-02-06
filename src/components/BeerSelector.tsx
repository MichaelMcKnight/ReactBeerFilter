import { useState } from "react";
import Selector from "./BeerSelector/Selector";
import List from "./BeerSelector/List";

const BeerSelector = () => {
  const [selectValue, setSelectValue] = useState<string | null>(null);
  return (
    <>
      <Selector
        items={["Ale", "Stouts"]}
        value={selectValue}
        onChange={setSelectValue}
      />
      <List selectedValue={selectValue} />
    </>
  );
};

export default BeerSelector;
