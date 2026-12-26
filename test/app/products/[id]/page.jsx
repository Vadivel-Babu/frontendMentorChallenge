import React, { Suspense } from "react";
import Productdetails from "./Productdetails";
import Link from "next/link";
import Button from "@/src/ui/Button";

const SingleProductPage = async ({ params }) => {
  return (
    <div className="p-5">
      <Link href={"/products"}>
        <Button text="back" />
      </Link>
      <Suspense fallback={<p>loading...</p>}>
        <Productdetails params={params} />
      </Suspense>
    </div>
  );
};

export default SingleProductPage;
