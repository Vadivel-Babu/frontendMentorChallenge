import Image from "next/image";
import React from "react";

const Productdetails = async ({ params }) => {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const data = await res.json();

  return (
    <div className="border p-2">
      <Image width={300} height={300} src={data.thumbnail} alt="products" />
      <h1>{data.title}</h1>
      <h2>{data.brand}</h2>
      <p>{data.price}</p>
    </div>
  );
};

export default Productdetails;
