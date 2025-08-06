import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const Navbar = () => {
  const { user } = useUser();

  return (
    <nav className="flex items-center justify-between p-4 bg-gray-100 shadow">
      <div className="flex gap-6">
        <Link to="/" className="font-bold text-lg">בית</Link>
        <Link to="/category/נעליים" className="hover:underline">חנות</Link>
      </div>

      <div>
        {user ? (
          <>
            <span className="ml-4">מחובר: {user.name}</span>
            <Link to="/user" className="ml-4 text-blue-600 hover:underline">אזור אישי</Link>
          </>
        ) : (
          <Link to="/user" className="text-blue-600 hover:underline">התחבר</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;