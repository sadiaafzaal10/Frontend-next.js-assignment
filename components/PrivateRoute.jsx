"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const PrivateRoute = ({ children }) => {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("userToken");

    if (!token) {
      // Redirect if no token
      router.replace("/register");
    } else {
      setIsAuthorized(true); // token exists
    }
  }, [router]);

  // Render children only if authorized
  if (!isAuthorized) return null; // or a loading spinner

  return children;
};

export default PrivateRoute;
