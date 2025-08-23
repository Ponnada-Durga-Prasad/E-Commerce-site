import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";
import WishListCard from "../components/WishListCard";
import { useNavigate } from "react-router-dom";
const WishList = () => {
  const navigate = useNavigate();
  const { wishlist } = useSelector((state) => state.wishlist);
  const { token } = useSelector((state) => state.auth);
  return (
    <>
      <Navbar />
      {token.access_token ? (
        <main className="mt-3">
          <p className="text-4xl text-center">My Wishlist</p>
          <div className="flex flex-wrap justify-center gap-10 m-15">
            {wishlist?.length > 0 ? (
              wishlist.map((product) => (
                <WishListCard key={product.id} product={product} />
              ))
            ) : (
              <div className="flex flex-col gap-2">
                <p className="text-2xl">No Liked Items present</p>
                <p
                  className="text-2xl text-orange-400 underline hover:text-blue-400 hover:cursor-pointer"
                  onClick={() => navigate("/")}
                >
                  Please click here to add items
                </p>
              </div>
            )}
          </div>
        </main>
      ) : (
        <div className="flex flex-col gap-2 mt-10 ml-130">
          <p className="text-2xl">Please Login first</p>
          <p
            className="text-2xl text-orange-400 underline hover:cursor-pointer"
            onClick={() => navigate("/login")}
          >
            click here to login
          </p>
        </div>
      )}
    </>
  );
};

export default WishList;
