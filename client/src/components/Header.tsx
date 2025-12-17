import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { Page, setPage } from "../features/pageSlice";
import heartIcon from "./assets/heart.svg";
import cartIcon from "./assets/cart.svg";
import userIcon from "./assets/user.svg";
import bagIcon from "./assets/bag.svg";
import cancelIcon from "./assets/cancel.svg";
import reviewIcon from "./assets/reviews.svg";
import logoutIcon from "./assets/logout.svg";
import Search from "./Search";
import { sendRequest } from "../features/api";
import { setUser } from "../features/userSlice";

const pages = [
    { page: Page.Home, name: "Home", route: "/home" },
    { page: Page.Contact, name: "Contact", route: "/contact" },
    { page: Page.About, name: "About", route: "/about" },
    { page: Page.SignUp, name: "Sign Up", route: "/signup" },
];

export default function Header() {
    const [accountPanelOpened, setAccountPanelOpened] = useState(false);

    const page = useAppSelector((state) => state.page.type);
    const user = useAppSelector((state) => state.user);

    const dispatch = useAppDispatch();

    const logout = async () => {
        await sendRequest({ endpoint: "users/logout", method: "POST" });
        dispatch(setUser({}));
        dispatch(setPage(Page.SignUp));
    };

    return (
        <div className="flex justify-center w-svw pt-10 pb-4 border-b border-solid border-gray-300">
            <div
                className={`${accountPanelOpened ? "block" : "hidden"} fixed w-svw h-svh`}
                onMouseDown={() => setAccountPanelOpened(false)}
            ></div>
            <div className="flex flex-row items-center justify-between w-6xl">
                <h1 className="text-xl font-bold">Easy Trade</h1>
                <div className="flex flex-row items-start">
                    {pages.map((p, i) => {
                        if (user.userId !== undefined && p.page === Page.SignUp)
                            return null;

                        return (
                            <p
                                key={i}
                                className={`cursor-pointer ${page === p.page ? "border-b-2 border-solid border-gray-400" : ""} ${i === 0 ? "" : "ml-12"}`}
                                onClick={() => {
                                    dispatch(setPage(p.page));
                                    window.history.pushState(
                                        p.name,
                                        p.name,
                                        p.route,
                                    );
                                }}
                            >
                                {p.name}
                            </p>
                        );
                    })}
                </div>
                <div className="flex flex-row items-center">
                    <Search />
                    <img
                        className="h-9 ml-4 p-2 rounded-md hover:bg-gray-200 duration-200 transition-colors cursor-pointer"
                        src={heartIcon}
                        alt="favorite"
                    />
                    <img
                        className="h-9 ml-4 p-1 rounded-md hover:bg-gray-200 duration-200 transition-colors cursor-pointer"
                        src={cartIcon}
                        alt="cart"
                    />
                    <div className="relative w-max h-max">
                        <img
                            className="h-9 ml-4 p-1 rounded-md hover:bg-gray-200 duration-200 transition-colors cursor-pointer"
                            src={userIcon}
                            alt="user"
                            onClick={() =>
                                setAccountPanelOpened((prev) => !prev)
                            }
                        />
                        <div
                            className={`absolute top-9 right-0 w-max p-4 text-nowrap text-white text-sm rounded-md bg-black/30 backdrop-blur-2xl
                                        duration-200 transition-transform-opacity origin-top-right z-20
                                        ${accountPanelOpened ? "scale-100 opacity-100" : "scale-80 opacity-0 pointer-events-none"}`}
                            onClick={() => setAccountPanelOpened(false)}
                        >
                            {user.userId === undefined ? (
                                <div
                                    className="flex flex-row items-center cursor-pointer"
                                    onClick={() => {
                                        dispatch(setPage(Page.SignUp));
                                        window.history.pushState(
                                            "Sign Up",
                                            "Sign Up",
                                            "/signup",
                                        );
                                    }}
                                >
                                    <img
                                        className="white-svg h-6 mr-4"
                                        src={userIcon}
                                        alt="user"
                                    />
                                    <p>Sign Up</p>
                                </div>
                            ) : (
                                <>
                                    <div className="flex flex-row items-center cursor-pointer">
                                        <img
                                            className="white-svg h-6 mr-4"
                                            src={userIcon}
                                            alt="user"
                                        />
                                        <p>Manage My Account</p>
                                    </div>
                                    <div className="mt-3 flex flex-row items-center cursor-pointer">
                                        <img
                                            className="white-svg h-6 mr-4"
                                            src={bagIcon}
                                            alt="bag"
                                        />
                                        <p>My Order</p>
                                    </div>
                                    <div className="mt-3 flex flex-row items-center cursor-pointer">
                                        <img
                                            className="white-svg h-6 mr-4"
                                            src={cancelIcon}
                                            alt="cancel"
                                        />
                                        <p>My Cancellations</p>
                                    </div>
                                    <div className="mt-3 flex flex-row items-center cursor-pointer">
                                        <img
                                            className="white-svg h-6 mr-4"
                                            src={reviewIcon}
                                            alt="reviews"
                                        />
                                        <p>My Reviews</p>
                                    </div>
                                    <div
                                        className="mt-3 flex flex-row items-center cursor-pointer"
                                        onClick={() => logout()}
                                    >
                                        <img
                                            className="white-svg h-6 mr-4"
                                            src={logoutIcon}
                                            alt="logout"
                                        />
                                        <p>Logout</p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
