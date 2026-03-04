import { useState } from "react";
import Lottie from "lottie-react";
import RegisterAnimation from "../../../public/Lotties/LoginAnimation.json"; // আপনার নিজস্ব JSON দিতে পারেন

const Register = () => {
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirm = e.target.confirm.value;

    if (password.length < 6) {
      setError("⚠ পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে");
      return;
    }

    if (password !== confirm) {
      setError("❌ পাসওয়ার্ড মিলছে না");
      return;
    }

    // Save user (your logic: localStorage / API)
    console.log({ name, email, password });

    alert("Registration Successful 🎉");
    e.target.reset();
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left w-80">
          <Lottie animationData={RegisterAnimation} loop={true} />
        </div>

        <div className="card w-full max-w-sm shadow-xl bg-base-100">
          <form onSubmit={handleRegister} className="card-body space-y-1">
            <h2 className="text-xl font-bold text-center">
              PANDU-LIPI Register
            </h2>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <label className="label">পূর্ণ নাম</label>
            <input
              type="text"
              name="name"
              className="input input-bordered"
              required
              placeholder="আপনার নাম লিখুন"
            />

            <label className="label">ইমেইল</label>
            <input
              type="email"
              name="email"
              className="input input-bordered"
              required
              placeholder="আপনার ইমেইল দিন"
            />

            <label className="label">পাসওয়ার্ড</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="input input-bordered w-full"
                required
                placeholder="পাসওয়ার্ড দিন"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 cursor-pointer text-sm text-gray-500"
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            <label className="label">কনফার্ম পাসওয়ার্ড</label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                name="confirm"
                className="input input-bordered w-full"
                required
                placeholder="আবার লিখুন"
              />
              <span
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-3 cursor-pointer text-sm text-gray-500"
              >
                {showConfirm ? "Hide" : "Show"}
              </span>
            </div>

            <button className="btn btn-primary mt-4">রেজিস্টার করুন</button>

            <p className="text-center text-sm mt-2">
              ইতিমধ্যে একাউন্ট আছে?{" "}
              <a href="/login" className="text-primary font-semibold">
                লগইন করুন
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
