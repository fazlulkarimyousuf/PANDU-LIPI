import { useState } from "react";
import Lottie from "lottie-react";
import LoginAnimation from "../../../public/Lotties/LoginAnimation.json";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const email = e.target.email.value;
    const password = e.target.password.value;

    if (password.length < 6) {
      setError("⚠ পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে");
      setLoading(false);
      return;
    }

    // Your login logic (API / localStorage auth)
    console.log(email, password);

    setTimeout(() => {
      setLoading(false);
      alert("Login Successful 🎉");
      // navigate("/dashboard") or home page redirect
    }, 1000);
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left w-80">
          <Lottie animationData={LoginAnimation} loop={true} />
        </div>

        <div className="card w-full max-w-sm shadow-xl bg-base-100">
          <form onSubmit={handleLogin} className="card-body space-y-1">

            <h2 className="text-xl font-bold text-center">PANDU-LIPI Login</h2>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <label className="label">ইমেইল</label>
            <input
              type="email"
              name="email"
              className="input input-bordered"
              required
              placeholder="আপনার ইমেইল দিন"
            />

            <label className="label">পাসওয়ার্ড</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="input input-bordered w-full"
                required
                placeholder="পাসওয়ার্ড দিন"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 cursor-pointer text-sm text-gray-500"
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            <button
              disabled={loading}
              className="btn btn-primary mt-4"
            >
              {loading ? "অপেক্ষা করুন..." : "লগইন"}
            </button>

            <p className="text-center text-sm mt-2">
              নতুন একাউন্ট নেই?{" "}
              <a href="/register" className="text-primary font-semibold">
                রেজিস্টার করুন
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
