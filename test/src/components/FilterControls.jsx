"use client";

import Button from "../ui/Button";
import { useState } from "react";
import { usePathname, useSearchParams, useRouter } from "next/navigation";

const FilterControls = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [text, setText] = useState(searchParams.get("search") || "");

  function searchHandler(e) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (text) {
      params.set("search", text);
    } else {
      params.delete("search");
    }
    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <>
      <div className="flex items-center justify-center focus:outline-none   my-5 sticky top-0 bg-white p-5">
        <form>
          <input
            type="text"
            placeholder="search"
            value={text}
            className="border rounded-2xl p-2 mr-2"
            onChange={(e) => setText(e.target.value)}
          />
          <Button text="search" click={searchHandler} />
        </form>
      </div>
    </>
  );
};

export default FilterControls;
