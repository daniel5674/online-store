import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    clearCart,
    updateQuantity
  } = useCart();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return <div className="p-6 text-center text-gray-600">העגלה ריקה 😕</div>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">העגלה שלך</h2>

      <ul>
        {cartItems.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between border-b py-4"
          >
            <div className="flex flex-col gap-2">
              <h3 className="font-semibold">{item.name}</h3>
              <p>מחיר ליחידה: ₪{item.price}</p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity - 1)
                  }
                  className="bg-gray-300 px-2 py-0.5 rounded hover:bg-gray-400 text-sm"
                >
                  ➖
                </button>

                <span className="font-bold text-lg">{item.quantity}</span>

                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                  className="bg-gray-300 px-2 py-0.5 rounded hover:bg-gray-400 text-sm"
                >
                  ➕
                </button>
              </div>

              <p>סה"כ: ₪{item.price * item.quantity}</p>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              הסר מוצר
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-between items-center">
        <p className="text-xl font-bold">סה"כ לתשלום: ₪{totalPrice}</p>
        <button
          onClick={clearCart}
          className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          נקה עגלה
        </button>
      </div>

      <div className="mt-6 text-center">
        <Link
          to="/checkout"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
        >
          המשך לתשלום
        </Link>
      </div>
    </div>
  );
};

export default CartPage;