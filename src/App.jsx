import { useEffect, useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import "./index.css";
import appStore from "./utils/appStore";
import { auth } from "./utils/firebase";
import { addUser, removeUser } from "./utils/userSlice";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Browse from "./components/Browse";
import Profile from "./components/Profile";
import Error from "./components/Error";

// Guard for private pages: logged out -> go to "/"
const ProtectedRoute = ({ children }) => {
  const user = useSelector((store) => store.user);
  if (!user) return <Navigate to="/" replace />;
  return children;
};

// Guard for public pages: logged in -> go to "/browse"
const PublicRoute = ({ children }) => {
  const user = useSelector((store) => store.user);
  if (user) return <Navigate to="/browse" replace />;
  return children;
};

const appRouter = createBrowserRouter([
  { 
    path: "/", 
    element: <PublicRoute><Signup /></PublicRoute> 
  },
  { 
    path: "/login", 
    element: <PublicRoute><Login /></PublicRoute> 
  },
  { 
    path: "/browse", 
    element: <ProtectedRoute><Browse /></ProtectedRoute> 
  },
  { 
    path: "/profile", 
    element: <ProtectedRoute><Profile /></ProtectedRoute> 
  },
  { 
    path: "*", 
    element: <Error /> 
  },
]);

const AppRoutes = () => {
  const dispatch = useDispatch();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    // Firebase tells us whenever the user signs in or out
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(addUser({ 
          uid: uid,
          email: email,
          displayName: displayName,
          photoURL: photoURL,
        }));
      } else {
        dispatch(removeUser());
      }
      setAuthChecked(true); // Firebase has answered
    });

    return () => unsubscribe(); // stop listening when App unmounts
  }, []);

  // Don't show any page until we know if the user is logged in
  if (!authChecked) return <div className="min-h-screen bg-black" />;

  return <RouterProvider router={appRouter} />;
};

function App() {
  return (
    <Provider store={appStore}>
      <AppRoutes />
    </Provider>
  );
}

export default App;