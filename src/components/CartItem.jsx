import { BiTrash } from "react-icons/bi";
function CartItem(props) {
    return (
       <div className="mr-1.5 flex items-center justify-between">
        {props.title} - GHC {props.price} 
        <button className="m-3 cursor-pointer hover:bg-red-400 rounded-xl ml-4 px-3 py-2" onClick={() => {
           props.removeFromCart(props.id)
        }}
        >
           <BiTrash />
        </button>
       </div>
    )
}

export default CartItem;