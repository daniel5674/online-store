import { Link } from 'react-router-dom';

const CategoryCard = ({ name, image }) => {
  return (
    <Link to={`/category/${name}`} className="block text-center">
      <div className="bg-white shadow rounded-lg overflow-hidden p-4 hover:shadow-lg transition">
        <img
          src={image}
          alt={name}
          className="w-28 h-16 object-contain mx-auto mb-2"
        />
        <h3 className="text-lg font-semibold text-gray-700">
          {name.charAt(0).toUpperCase() + name.slice(1)}
        </h3>
      </div>
    </Link>
  );
};

export default CategoryCard;