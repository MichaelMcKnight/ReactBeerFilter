import { useState, useEffect, useMemo } from "react";
import type { Beer } from "../../types/index";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import RatingStars from "./RatingStars";
import { Card, CardContent } from "../ui/card";
import { Separator } from "../ui/separator";
import InputSearch from "./InputSearch";

type ListProps = {
  selectedValue: string | null;
};

// There are some funky names in the API data I don't want to show - so I did this.
const excludeedNames = ["Hi", "{{&random}}", "enes"];

const List = ({ selectedValue }: ListProps) => {
  const [data, setData] = useState<Beer[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    if (!selectedValue) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://api.sampleapis.com/beers/${selectedValue}`,
        );
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedValue]);

  const filteredData = useMemo(() => {
    const q = query.trim().toLowerCase();

    return data.filter((item) => {
      if (!item.name) return false;
      if (excludeedNames.includes(item.name)) return false;
      if (!q) return true;

      return item.name.toLowerCase().includes(q);
    });
  }, [data, query]);

  let content: React.ReactNode;

  if (!selectedValue) {
    content = <p>Select a beer type to see results</p>;
  } else if (loading) {
    content = <p>Loading beers...</p>;
  } else if (error) {
    content = <p>Error: {error}</p>;
  } else if (data && data.length > 0) {
    content = (
      <>
        <InputSearch value={query} onChange={setQuery} />
        <div className="md:hidden space-y-3">
          {filteredData.map((item: Beer) => (
            <Card key={item.id}>
              <CardContent className="p-4">
                <div className="flex flex-col gap-4">
                  {item.image?.trim() ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      width={25}
                      className="p-4 w-25 rounded-md object-cover border mx-auto"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://morebeer.com/cdn/shop/files/28990.png";
                        e.currentTarget.onerror = null;
                      }}
                    />
                  ) : (
                    <div className="h-14 w-14 rounded-md border bg-muted grid place-items-center text-xs text-muted-foreground">
                      No img
                    </div>
                  )}
                  <div className="font-medium leading-tight truncate">
                    {item.name}
                  </div>

                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Rating</span>
                    {item.rating?.average ? (
                      <RatingStars rating={item.rating.average} />
                    ) : (
                      <span className="text-muted-foreground">N/A</span>
                    )}
                  </div>

                  <Separator className="my-3" />

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Price</span>
                    <span className="font-medium tabular-nums">
                      {item.price}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="hidden md:block">
          <Table className="text-left table-auto w-full">
            <TableHeader>
              <TableRow className="font-semibold">
                <TableHead>Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead className="text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item: Beer) => (
                <TableRow key={item.id}>
                  <TableCell>
                    {item.image?.trim() ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        width={100}
                        className="p-4 w-25 rounded-md object-cover border"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          // swap to a local placeholder (or hide it)
                          e.currentTarget.src =
                            "https://morebeer.com/cdn/shop/files/28990.png";
                          e.currentTarget.onerror = null; // prevent infinite loop
                        }}
                      />
                    ) : (
                      <span>No Image</span>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>
                    {item.rating?.average ? (
                      <RatingStars rating={item.rating.average} />
                    ) : (
                      "N/A"
                    )}
                  </TableCell>
                  <TableCell className="text-right">{item.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </>
    );
  } else {
    content = <p>No Results.</p>;
  }

  return (
    <div>
      <h2>Beer Results</h2>
      {content}
    </div>
  );
};

export default List;
