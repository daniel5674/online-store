import { useState } from 'react';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom'; 

const UserPage = () => {
  const { user, login, logout } = useUser();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      login(formData);
      navigate('/');
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      {user ? (
        <div>
          <h2 className="text-2xl font-bold mb-4">שלום, {user.name} 👋</h2>
          <p className="mb-2">Email: {user.email}</p>
          <button
            onClick={() => {
              logout();
              navigate('/'); // אחרי התנתקות חזרה לדף הבית
            }}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            התנתק
          </button>
        </div>
      ) : (
        <form onSubmit={handleLogin} className="space-y-4">
          <h2 className="text-xl font-semibold mb-4">התחברות</h2>
          <input
            name="name"
            type="text"
            placeholder="שם"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="אימייל"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            התחבר
          </button>
        </form>
      )}
    </div>
  );
};

export default UserPage;