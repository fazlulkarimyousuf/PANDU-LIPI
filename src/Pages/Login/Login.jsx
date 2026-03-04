import { useState } from "react";
import Swal from "sweetalert2";

const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user.email || !user.password) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please fill all fields!",
      });
      return;
    }

    // save user
    localStorage.setItem("user", JSON.stringify(user));

    // ✅ SweetAlert Success Popup
    Swal.fire({
      title: "Login Successful 🎉",
      text: "Welcome back!",
      icon: "success",
      confirmButtonText: "Continue",
      confirmButtonColor: "#16a34a",
    });
  };

  const loginUser = () => {
    console.log("login");
    
  }

  return (
    <div className=" py-20 flex items-center justify-center bg-base-200">
      <div className="card w-full max-w-sm shadow-2xl bg-base-100">
        <form onSubmit={handleSubmit} className="card-body">
          <h2 className="text-2xl font-bold text-center">Login</h2>

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="input input-bordered"
            value={user.email}
            onChange={handleChange}
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="input input-bordered"
            value={user.password}
            onChange={handleChange}
          />

          <button onClick={loginUser} className="btn btn-primary mt-4">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;