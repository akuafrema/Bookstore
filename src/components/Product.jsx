import { FaShoppingCart } from "react-icons/fa";

const Product = (props) => {
  const handleClick = () => {
    if (props.inCart) {
      props.removeFromCart(props.id);
    } else {
      props.addToCart(props.id);
    }
  };

  const { image, title, author, lang, price } = props;

  return (
    <div className="p-4 rounded-xl shadow-lg bg-white hover:shadow-xl transition">
      <img
        src={`src/assets/${image}`}
        alt={title}
        className="w-full h-40 object-scale-down rounded-xl mb-3"
      />
      <div> 
        <h3 className="text-lg font-bold text-center">{title}</h3>
        <p className="text-sm text-gray-600 text-center">by: {author}</p>
        <p className="text-sm text-center">Language: {lang}</p>
        <p className="font-semibold text-sm mt-2 text-center">Price: GHC {price}</p>

        <button
          onClick={handleClick}
          className="cursor-pointer mt-3 px-8 py-1 bg-green-800 text-white
                   rounded-3xl hover:bg-green-700 flex items-center gap-2"
        >
          {props.inCart ? "In cart" : "Add to cart"}
        </button>
      </div>
    </div>
  );
};

export default Product;
