import Image from "next/image";
import Link from "next/link";
import React from "react";

const ProductCard = ({ id, name, image, price }) => {
  return (
    <div className="max-w-[300px] border rounded-md p-2">
      <Image
        width={100}
        className="object-cover"
        src={image}
        height={100}
        alt="img"
      />
      <h1>{name}</h1>
      <p>{price}</p>
      <Link href={`/products/${id}`}>view</Link>
    </div>
  );
};

export default ProductCard;
