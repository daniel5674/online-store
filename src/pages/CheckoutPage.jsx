import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
    const { cartItems, clearCart } = useCart();
    const navigate = useNavigate();
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: ''
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert('העגלה ריקה!');
      return;
    }

    alert('✅ ההזמנה בוצעה בהצלחה!');
    console.log('🧾 פרטי ההזמנה:', formData, cartItems);
    clearCart();
    navigate('/');   
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      {/* 🛒 פרטי עגלה */}
      <div className="bg-white p-6 shadow rounded">
        <h2 className="text-xl font-bold mb-4 text-blue-700">סיכום הזמנה</h2>
        {cartItems.length === 0 ? (
          <p className="text-gray-500">אין פריטים בעגלה.</p>
        ) : (
          <ul className="space-y-4">
            {cartItems.map((item, index) => (
              <li key={index} className="border-b pb-2">
                <div className="flex justify-between">
                  <span>{item.name} ({item.quantity})</span>
                  <span className="font-bold text-green-600">
                    ₪{item.price * item.quantity}
                  </span>
                </div>
              </li>
            ))}
            <li className="pt-4 border-t flex justify-between font-semibold text-lg">
              <span>סה״כ:</span>
              <span className="text-green-700">₪{totalPrice}</span>
            </li>
          </ul>
        )}
      </div>

      {/* 📝 טופס פרטים */}
      <div className="bg-white p-6 shadow rounded">
        <h2 className="text-xl font-bold mb-4 text-blue-700">פרטי משלוח</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="fullName"
            type="text"
            placeholder="שם מלא"
            value={formData.fullName}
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
          <input
            name="phone"
            type="tel"
            placeholder="טלפון"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            name="address"
            type="text"
            placeholder="כתובת"
            value={formData.address}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            name="city"
            type="text"
            placeholder="עיר"
            value={formData.city}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            name="postalCode"
            type="text"
            placeholder="מיקוד"
            value={formData.postalCode}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <textarea
            name="notes"
            placeholder="הערות (לא חובה)"
            value={formData.notes}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            rows="3"
          />
          <button
            type="submit"
            className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
          >
            בצע הזמנה
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;