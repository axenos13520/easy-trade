import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./app/hooks";
import About from "./components/About";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Home from "./components/Home";
import { Page, setPage } from "./features/pageSlice";
import Signup from "./components/Signup";
import Footer from "./components/Footer";
import { sendRequest } from "./features/api";
import { setUser } from "./features/userSlice";

const routes: { [key: string]: Page } = {
    "/home": Page.Home,
    "/about": Page.About,
    "/contact": Page.Contact,
    "/signup": Page.SignUp,
};

export default function App() {
    const page = useAppSelector((state) => state.page.type);

    const dispatch = useAppDispatch();

    useEffect(() => {
        let path = window.location.pathname;

        if (path in routes) {
            dispatch(setPage(routes[path]));
        } else {
            path = "/home";
            window.history.pushState("home", "Home", path);
        }

        const verifyToken = async () => {
            const userInfo = await sendRequest({
                endpoint: "users/verify",
                method: "GET",
            });

            if (!("error" in userInfo)) {
                dispatch(setUser(userInfo));
            }
        };

        verifyToken();
    }, []);

    return (
        <>
            <Header />
            {page === Page.Home ? (
                <Home />
            ) : page === Page.About ? (
                <About />
            ) : page === Page.Contact ? (
                <Contact />
            ) : page === Page.SignUp ? (
                <Signup />
            ) : null}
            <Footer />
        </>
    );
}
