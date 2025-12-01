import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Account() {
  const { currentUser, login, register, logout, removeFromCart } = useContext(UserContext);

  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submit = () => {
    if (!username || !password) {
      alert("Fields cannot be empty");
      return;
    }

    if (isSignUp) {
      const ok = register(username, password);
      if (!ok) alert("Username already exists!");
    } else {
      const ok = login(username, password);
      if (!ok) alert("Invalid login credentials");
    }
  };

  // Calculate total price
  const cartTotal = currentUser
    ? currentUser.cart.reduce((sum, item) => sum + item.discount, 0)
    : 0;

  if (currentUser)
    return (
      <div className="min-h-screen bg-[#272F41] flex flex-col items-center p-6 text-white">
        <h1 className="text-3xl font-bold mb-6">{`Welcome, ${currentUser.username}`}</h1>

        <h2 className="text-2xl mb-4 border-b-2 border-[#FFB900] pb-2">Your Cart</h2>

        {currentUser.cart.length === 0 ? (
          <p className="text-gray-300 mb-6">Your cart is empty.</p>
        ) : (
          <div className="flex flex-col gap-4 w-full max-w-md">
            {currentUser.cart.map((item) => (
              <div
                key={item.id}
                className="bg-[#272F41] border border-[#FFB900] rounded-2xl p-4 flex justify-between items-center shadow-lg"
              >
                <div>
                  <p className="font-semibold text-lg">{item.name}</p>
                  <p className="text-[#FFB900] font-bold text-md">${item.discount.toFixed(2)}</p>
                </div>
                <button
                  className="px-4 py-2 bg-[#FFB900] text-[#272F41] font-semibold rounded-xl hover:bg-[#FFD54F] transition"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}

            {/* Total Price Section */}
            <div className="mt-4 p-4 bg-[#23894e] rounded-2xl shadow-inner flex justify-between items-center font-bold text-white text-lg">
              <span>Total:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            {/* Cash Out Button */}
            <button
              className="mt-4 w-full py-3 bg-[#FFB900] text-[#272F41] font-bold rounded-2xl hover:bg-[#FFD54F] transition text-lg"
              onClick={() => alert(`You cashed out $${cartTotal.toFixed(2)}!`)}
            >
              Cash Out
            </button>
          </div>
        )}

        <button
          className="mt-6 px-6 py-3 bg-[#23894e] font-bold rounded-2xl hover:bg-[#1e743f] transition"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#272F41] flex flex-col items-center justify-center p-6 text-white">
      <div className="bg-[#1f2638] p-8 rounded-3xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">
          {isSignUp ? "Sign Up" : "Sign In"}
        </h1>

        <input
          className="w-full mb-4 p-3 rounded-xl border border-[#FFB900] bg-[#272F41] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FFB900]"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="w-full mb-6 p-3 rounded-xl border border-[#FFB900] bg-[#272F41] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FFB900]"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={submit}
          className="w-full py-3 bg-[#FFB900] text-[#272F41] font-bold rounded-2xl hover:bg-[#FFD54F] transition text-lg"
        >
          {isSignUp ? "Create Account" : "Login"}
        </button>

        <p className="text-center mt-4 text-gray-300">
          {isSignUp ? "Already have an account?" : "Need an account?"}{" "}
          <span
            className="text-[#FFB900] cursor-pointer font-semibold hover:underline"
            onClick={() => setIsSignUp(!isSignUp)}
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </span>
        </p>
      </div>
    </div>
  );
}
