import { NavLink } from "react-router";

const Navbar = () => {
  const links = (
    <>
      <NavLink className="btn hover:btn-primary" to="/alHadis">
        AlHadis
      </NavLink>
      <NavLink className="btn hover:btn-primary" to="/alQuarn">
        AlQuarn
      </NavLink>
      <NavLink className="btn hover:btn-primary" to="/authors">
        Authors
      </NavLink>
      <NavLink className="btn hover:btn-primary" to="/bookCard">
        Book
      </NavLink>
      <NavLink className="btn hover:btn-primary" to="/fiqah">
        Fiqah
      </NavLink>
      <NavLink className="btn hover:btn-primary" to="/IslamicLittaresi">
        Littaresi
      </NavLink>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 gap-5 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <NavLink className="btn btn-ghost" to="/">
          📚PANDU-LIPI/পাণ্ডু লিপি
        </NavLink>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-5">{links}</ul>
      </div>
      <div className="navbar-end">
        <NavLink className="btn btn-primary hover:btn-ghost" to="/login">
          Login
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
