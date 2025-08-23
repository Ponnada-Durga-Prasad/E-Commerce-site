import Navbar from "../components/Navbar";
import { useEffect } from "react";
import { getAllProducts } from "../api/getAllProducts";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import { getAllCategories } from "../api/getAllCategories";
import {
  PRODUCTS_FETCHING_REQUEST,
  PRODUCTS_FETCHING_SUCCESS,
} from "../redux/slices/ProductSlice";
import { getProductsByCategory } from "../utils/getProductsByCategory";
import {
  CATEGORY_FETCHING_SUCCESS,
  SET_SELECTED_CATEGORY,
  SET_CATEGORY_PRODUCTS,
} from "../redux/slices/CategorySlice";
import Loader from "../components/Loader";
import Sidebar from "../components/Sidebar";
const Home = () => {
  const dispatch = useDispatch();

  const state = useSelector((state) => state);

  const { products } = useSelector((state) => state.products);
  const { categories, filteredProducts } = useSelector(
    (state) => state.categories
  );
  useEffect(() => {
    dispatch(PRODUCTS_FETCHING_REQUEST());
    (async () => {
      const data = await getAllProducts();
      const categories = await getAllCategories();
      console.log("all categories", categories[0]);

      const updatedCategories = [...categories, { id: "5a", name: "all" }];
      dispatch(PRODUCTS_FETCHING_SUCCESS({ products: data }));
      dispatch(CATEGORY_FETCHING_SUCCESS({ categories: updatedCategories }));
      dispatch(SET_CATEGORY_PRODUCTS({ categoryProducts: data }));
    })();
  }, [dispatch]);

  const handleCategory = (categoryName) => {
    dispatch(SET_SELECTED_CATEGORY({ category: categoryName }));

    if (categoryName === "all") {
      dispatch(SET_CATEGORY_PRODUCTS({ categoryProducts: products }));
    } else {
      const filtredProducts = getProductsByCategory(products, categoryName);
      dispatch(SET_CATEGORY_PRODUCTS({ categoryProducts: filtredProducts }));
    }
  };

  if (state.products.loading) {
    return <Loader />;
  }
  return (
    <>
      <Navbar />
      <main>
        <div className="grid grid-cols-[260px_1fr] relative">
          {/* Sidebar */}
          <aside className="sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto border-r bg-white">
            <Sidebar />
          </aside>

          {/* Main content */}
          <section className="min-w-0">
            {/* Categories - horizontal scroll only */}
            <div className="w-full overflow-x-auto scrollbar-hide bg-white shadow-sm">
              <div className="flex gap-6 px-6 py-4 min-w-max">
                {categories?.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategory(category.name)}
                    className="flex flex-col items-center flex-shrink-0 w-24 cursor-pointer group"
                  >
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-20 h-20 rounded-full object-cover border border-gray-200 shadow-sm group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="text-sm text-gray-700 mt-2 group-hover:text-orange-500">
                      {category.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Products grid */}
            <div className="max-w-7xl mx-auto px-6 py-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-hidden">
                {filteredProducts?.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default Home;
