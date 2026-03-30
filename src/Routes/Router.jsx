import { createBrowserRouter } from "react-router";
import RootLayout from '../Layout/RootLayout';
import ErrorPage from "../components/ErrorPage";
import Contact from "../pages/Contact";
import About from "../pages/About";
import Shop from "../pages/Shop";
import Home from "../pages/Home";
import Login from "../pages/AuthPages/Login";
import Register from "../pages/AuthPages/Register";
import ForgotPassword from "../pages/AuthPages/ForgotPassword";
import Cart from "../pages/Cart";
import ProductDetails from "../pages/ProductDetails/ProductDetails";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import ReturnAndExchange from "../pages/ReturnAndExchange";
import TermsAndConditions from "../pages/TermsAndConditions";

const Router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <Home /> },
            { path: 'contact', element: <Contact /> },
            { path: 'about', element: <About /> },
            { path: 'shop', element: <Shop /> },
            { path: 'privacy&policy', element: < PrivacyPolicy /> },
            { path: 'return&exchange', element: <ReturnAndExchange /> },
            { path: 'terms&conditions', element: <TermsAndConditions /> },

            // Auth Routes
            { path: 'login', element: <Login /> },
            { path: 'register', element: <Register /> },
            { path: 'forgot-password', element: <ForgotPassword /> },

            // Product Routes
            { path: '/shop/:id', element: <ProductDetails /> },

            // cart Route
            { path: '/cart', element: <Cart /> }
        ],
    }
])

export default Router;