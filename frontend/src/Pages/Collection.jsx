import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { assets } from "../../public/assets/frontend_assets/assets";
import Title from "../Components/Title";
import ProductItem from "../Components/ProductItem";

const Collection = () => {
  const { products,search , showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [catogary,setCatogary] = useState([]);
  const [subCatogary,setSubCatogary] = useState([]);
  const [sortType, setSortType] = useState('Relevance');

  const togglecatogary = (e) =>{
    if(catogary.includes(e.target.value)){
      setCatogary(prev => prev.filter((item) => item !== e.target.value))
    }
    else{
      setCatogary(prev => [...prev, e.target.value])
    }
  }

  const togglesubcatogary = (e) =>{
    if(subCatogary.includes(e.target.value)){
      setSubCatogary(prev => prev.filter((item) => item !== e.target.value))
    }
    else{
      setSubCatogary(prev => [...prev, e.target.value])
    }
  }


  const applyfilter = () => {
    let productsCopy = products.slice();
    if(showSearch && search){
      productsCopy = productsCopy.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase()));
    }

    if (catogary.length > 0){
      productsCopy = productsCopy.filter((item) => catogary.includes(item.category));
    }

    if(subCatogary.length > 0){
      productsCopy = productsCopy.filter((item) => subCatogary.includes(item.subCategory));
    }
    setFilteredProducts(productsCopy);
  }

  const sortProduct = () => {
    let filterproductCopy = filteredProducts.slice();
    switch(sortType){
      case 'low-high':
        setFilteredProducts(filterproductCopy.sort((a,b)=>(a.price - b.price)))
        break;

      case 'high-low':
        setFilteredProducts(filterproductCopy.sort((a,b)=>(b.price - a.price)))
        break;
        
        default:
          applyfilter();
          break;
    }
  }

  useEffect(()=>{
   applyfilter();
  },[catogary,subCatogary,search,showSearch,products])

  useEffect(()=>{
    sortProduct();
  },[sortType])
  
  
  
  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* filter options */}
      <div className="min-w-60">
        <p onClick={()=>setShowFilter(!showFilter)} className="my-2 text-xl flex items-center cursor-pointer gap-2">
          FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? "rotate-90" : ""}`} src={assets.dropdown_icon} alt="" />
        </p>
        {/* catogary filters */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">CATAGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2 ">
              <input className="w-3" type="checkbox" value={'Men'} onChange={togglecatogary} />Men
            </p>
             <p className="flex gap-2 ">
              <input className="w-3" type="checkbox" value={'Women'} onChange={togglecatogary} />Women
            </p>
             <p className="flex gap-2 ">
              <input className="w-3" type="checkbox" value={'Kids'} onChange={togglecatogary} />Kids
            </p>
          </div>
        </div>
        {/* sub catogary filters */}
        <div
          className={`border border-gray-300 pl-5 py-3 my-5 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2 ">
              <input className="w-3" type="checkbox" value={'Topwear'} onChange={togglesubcatogary} />Topwear
            </p>
             <p className="flex gap-2 ">
              <input className="w-3" type="checkbox" value={'Bottomwear'} onChange={togglesubcatogary} />Bottomwear
            </p>
             <p className="flex gap-2 ">
              <input className="w-3" type="checkbox" value={'Winterwear'} onChange={togglesubcatogary} />Winterwear
            </p>
          </div>
        </div>
      </div>
      {/* Rightt Side*/}
      <div className="flex-1 ">
         <div className="flex justify-between text-base sm:text-2xl mb-4">
            <Title text1='ALL' text2='COLLECTIONS'/>
            {/* product sort */}
            <select onChange={(e)=>setSortType(e.target.value)} className="border-2 border-gray-300 text-sm px-2">
              <option     value="Relevance">Sort by:Relevance</option>
              <option   value="low-high">Sort by:Low to High</option>
              <option   value="high-low">Sort by:High to Low</option>
            </select>
         </div>
         {/* map products */}
         <div className="grid grid-cols-2 md-grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
           {
            filteredProducts.map((item,index)=>(
              <ProductItem key={index} name={item.name} price={item.price} image={item.image} id={item._id}/>
            ))
           }
         </div>
      </div>
    </div>
  );
};

export default Collection;
