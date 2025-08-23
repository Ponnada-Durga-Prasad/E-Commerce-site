import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { SET_SELECTED_CATEGORY } from "../redux/slices/CategorySlice";
import {
  SET_CATEGORY_PRODUCTS,
  FILTER_BY_PRICE,
  SET_CLEARED_PRODUCTS,
} from "../redux/slices/CategorySlice";
import { getProductsByCategory } from "../utils/getProductsByCategory";
// import { getProductsByPrice } from "../assets/utils/findProductsByPrice";
const Sidebar = () => {
  const dispatch = useDispatch();
  const [value, setValue] = useState("100");
  const { categories, categoryProducts, selectedCategory } = useSelector(
    (state) => state.categories
  );
  console.log(categories);
  const { products } = useSelector((state) => state.products);
  const handleCategroy = (categoryName) => {
    dispatch(SET_SELECTED_CATEGORY({ category: categoryName }));
    if (categoryName === "all") {
      dispatch(SET_CATEGORY_PRODUCTS({ categoryProducts: products }));
    } else {
      const filtredProducts = getProductsByCategory(products, categoryName);
      dispatch(SET_CATEGORY_PRODUCTS({ categoryProducts: filtredProducts }));
    }
  };
  function handlePriceSort(sortOrder) {
    console.log("sidebar", categoryProducts);

    const sortedProducts = [...categoryProducts].sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );
    dispatch(SET_CATEGORY_PRODUCTS({ categoryProducts: sortedProducts }));
  }

  function handleRange(priceRange) {
    console.log(priceRange);
    setValue(priceRange);
    dispatch(FILTER_BY_PRICE({ minPrice: 0, maxPrice: priceRange }));
  }

  function clearFilters() {
    setValue(100);
    dispatch(SET_CLEARED_PRODUCTS());
    dispatch(SET_SELECTED_CATEGORY({ category: "All" }));
  }

  return (
    <div className="w-64 flex flex-col gap-3 p-4 h-full overflow-y-auto">
      <div className="flex gap-20">
        <p>Filter</p>
        <button
          className="underline text-orange-300 hover:cursor-pointer"
          onClick={clearFilters}
        >
          Clear
        </button>
      </div>

      <div className="flex flex-col w-50">
        <p className="text-xl">Price</p>
        <div className="flex gap-8">
          <span>25</span>
          <span>50</span>
          <span>75</span>
          <span>100</span>
        </div>
        <input
          type="range"
          step={25}
          min="25"
          max="100"
          value={value}
          onChange={(e) => handleRange(e.target.value)}
          className="w-[180px]"
        />
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-xl">Category</p>
        {categories?.length > 0 &&
          categories.map((category) => (
            <div key={category.name} className="flex gap-5">
              <input
                type="radio"
                name="category"
                value={category.name}
                onChange={() => handleCategroy(category.name)}
                checked={
                  category.name.toLowerCase() === selectedCategory.toLowerCase()
                }
              />
              <p>{category.name}</p>
            </div>
          ))}
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-xl">Sort by</p>
        <div className="flex gap-2">
          <input
            type="radio"
            name="priceSorting"
            value="asc"
            onChange={(e) => handlePriceSort(e.target.value)}
          />
          <p>Price - Low to High</p>
        </div>
        <div className="flex gap-2 w-[200px]">
          <input
            type="radio"
            name="priceSorting"
            value="des"
            onChange={(e) => handlePriceSort(e.target.value)}
          />
          <p>Price - High to Low</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
