import React from "react";
import Heading from "../Shared/Heading";
import ProductCard from "./ProductCard";

// images import
import Img1 from "../../assets/product/p-1.png";
import Img2 from "../../assets/product/p-2.png";
import Img3 from "../../assets/product/p-3.png";
import Img4 from "../../assets/product/p-4.png";
import Img5 from "../../assets/product/p-5.png";
import Img6 from "../../assets/product/p-9.png";
import Img7 from "../../assets/product/p-7.png";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Puma Sneakers",
    price: "1200",
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img2,
    title: "Leather Shoes",
    price: "420",
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img3,
    title: "Sneakers",
    price: "320",
    aosDelay: "400",
  },
  {
    id: 4,
    img: Img4,
    title: "casual shoes ",
    price: "220",
    aosDelay: "600",
  },
];
const ProductsData2 = [
  {
    id: 1,
    img: Img5,
    title: "Sneakers",
    price: "300",
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img6,
    title: "Loafers",
    price: "420",
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img7,
    title: "Sneakers",
    price: "3399",
    aosDelay: "400",
  },
  {
    id: 4,
    img: Img5,
    title: "Sneakers ",
    price: "620",
    aosDelay: "600",
  },
];
const Products = () => {
  return (
    <div>
      <div className="container">
        {/* Header section */}
        <Heading title="Our Products" subtitle={"Explore Our Products"} />
        {/* Body section */}
        <ProductCard data={ProductsData} />
        <ProductCard data={ProductsData2} />
      </div>
    </div>
  );
};

export default Products;
