
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const FavoritePage = () => {
  const { favorites, removeFromFavorites } = useFavorites();
  const { addToCart } = useCart();

  const [successMessage, setSuccessMessage] = useState('');

  const handleAddToCart = (product) => {
    addToCart(product);
    setSuccessMessage('המוצר נוסף לסל ✅');

    // מנקה את ההודעה אחרי 2.5 שניות
    setTimeout(() => setSuccessMessage(''), 2500);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">המועדפים שלי ❤️</h1>

      {successMessage && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded font-semibold text-center shadow">
          {successMessage}
        </div>
      )}

      {favorites.length === 0 ? (
        <p className="text-center text-gray-500">אין מוצרים במועדפים.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favorites.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded shadow p-4 flex flex-col items-center text-center"
            >
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-40 h-40 object-cover rounded mb-4"
                />
                <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
              </Link>
              <p className="text-green-600 font-bold mb-2">₪{product.price}</p>

              <button
                onClick={() => handleAddToCart(product)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition mb-2"
              >
                הוסף לסל 🛒
              </button>

              <button
                onClick={() => removeFromFavorites(product.id)}
                className="text-sm text-red-500 hover:underline"
              >
                הסר מהמועדפים
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritePage;