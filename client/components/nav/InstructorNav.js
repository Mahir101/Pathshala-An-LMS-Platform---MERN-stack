import { useState, useEffect } from "react";
import Link from "next/link";

//Inherit TopNav.js

const InstructorNav = () => {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    process.browser && setCurrent(window.location.pathname);
  }, [process.browser && window.location.pathname]);

  return (
    <div className="nav flex-column nav-pills">
      <Link href="/instructor">
        <a className={`nav-link ${current === "/instructor" && "active"}`}>
          Dashboard
        </a>
      </Link>
      <Link href="/instructor/analytics">
        <a className={`nav-link ${current === "/instructor/analytics" && "active"}`}>
        Analytics
        </a>
      </Link>
      <Link href="/instructor/course/create">
        <a
          className={`nav-link ${
            current === "/instructor/course/create" && "active"
          }`}
        >
          Course Create
        </a>
      </Link>

      //Updated Navbar - revenur section omitted
      //Activity details in overall analytics section

      {/* <Link href="/instructor/revenue">
        <a
          className={`nav-link ${
            current === "/instructor/revenue" && "active"
          }`}
        >
          Revenue
        </a>
      </Link> */}
    </div>
  );
};

export default InstructorNav;
