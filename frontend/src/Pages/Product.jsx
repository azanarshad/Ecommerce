import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";
import { assets } from "../../public/assets/frontend_assets/assets";
import RelatedProduct from "../Components/RelatedProduct";

const Product = () => {
  const { id } = useParams();
  const { products, currency,addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setsize] = useState("");

  const fetchProductData = async (e) => {
    products.map((item) => {
      if (item._id === id) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [id, products]);

  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* productdata */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* product images */}
        <div className="flex-1 flex flex-col-reverse sm:flex-row gap-3">
          <div className="flex sm:flex-col  overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal items-center sm:w-[18.7%] w-full">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                alt=""
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img src={image} className="w-full h-auto" alt="" />
          </div>
        </div>

        {/* product info */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2 ">{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className="pl-2">(122)</p>
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency}
            {productData.price}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5">
            {productData.description}
          </p>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
                <button
                  onClick={() => setsize(item)}
                  className={`border py-2 px-4 bg-gray-100  ${
                    size === item ? "border-orange-500" : ""
                  }`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button className=" bg-black text-white text-xs px-10 py-4 active:bg-gray-700" onClick={()=>addToCart(productData._id, size)}>
            Add to Cart
          </button>
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex  flex-col gap-1 ">
            <p>100% Original Product.</p>
            <p>Cash on Delivery Available on this Product.</p>
            <p>Easy return and exchange policy within 30 days.</p>
          </div>
        </div>
      </div>

      {/* Description and review section */}

      <div className="mt-20">
        <div className="flex ">
          <b className="border px-5 py-3 text-sm">Description</b>
          <p className="border px-5 py-3 text-sm">Reviews (122)</p>
        </div>
        <div className="flex flex-col gap-5 border px-6 py-6 text-sm text-gray-500">
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Laboriosam, nam, illum rem facere officiis quisquam aperiam eligendi
            eius quam quis iusto maiores nisi aut vitae! Officiis praesentium
            corrupti quam eligendi. Harum fugiat rem adipisci, beatae earum,
            quaerat iure eaque culpa impedit cupiditate commodi molestias autem.
            Exercitationem molestias tempora earum eveniet? Possimus dolorem,
            necessitatibus pariatur eos ex nisi blanditiis expedita quasi. Porro
            nam eveniet dolorem saepe qui quas debitis eligendi placeat
            dignissimos earum nihil maxime reiciendis, error velit amet
            voluptatum reprehenderit atque animi voluptate. Soluta doloribus
            similique ratione dolore iure porro.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi,
            doloremque.
          </p>
        </div>
      </div>

      {/* related products */}

      <RelatedProduct category={productData.category} subCategory={productData.subCategory}/>
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
