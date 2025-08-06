// src/pages/CategoryPage.jsx
import { useParams } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

const CategoryPage = () => {
  const { categoryName } = useParams();

  const filteredProducts = products.filter(
    (product) => product.category.toLowerCase() === categoryName.toLowerCase()
  );

  return (
    <div className="p-8 max-w-[1280px] mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {categoryName.charAt(0).toUpperCase() + categoryName.slice(1)}
      </h2>

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-600">לא נמצאו מוצרים לקטגוריה הזו</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;