import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import "./App.css";
import authService from "./appwrite/auth";
import { login, logout } from "./store/authSlice";
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { Outlet } from "react-router-dom";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getCurrentUser()
      .then(userData => {
        if (userData) {
          // Sanitize user data to remove non-serializable values from Appwrite Account object
          const sanitizedUser = {
            $id: userData.$id,
            name: userData.name,
            email: userData.email,
            emailVerification: userData.emailVerification,
            phone: userData.phone,
            phoneVerification: userData.phoneVerification,
            prefs: userData.prefs,
          };
          dispatch(login(sanitizedUser));
        } else {
          dispatch(logout());
        }
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  return !loading ? (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-400">
      <div className="w-full block">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : null;
}

export default App;
