import { useState } from "react";
import sideImage from "./assets/signup-side.jpg";
import { sendRequest } from "../features/api";
import { useAppDispatch } from "../app/hooks";
import { setUser } from "../features/userSlice";
import { Page, setPage } from "../features/pageSlice";

interface User {
    username: string;
    fullname: string;
    pwd: string;
    pwd_repeat: string;
}

const initialState: User = {
    username: "",
    fullname: "",
    pwd: "",
    pwd_repeat: "",
};

const errorColor = "red-700";

export default function Signup() {
    const [userForm, setUserForm] = useState<User>(initialState);
    const [errorInfo, setErrorInfo] = useState<User>(initialState);
    const [mode, setMode] = useState<"login" | "signup">("signup");

    const dispatch = useAppDispatch();

    const tryCreateUser = async () => {
        const newErrorInfo: User = { ...initialState };

        let valid = true;

        if (userForm.fullname.length === 0) {
            newErrorInfo.fullname = "Fill fullname field";
            valid = false;
        }

        if (userForm.username.length === 0) {
            newErrorInfo.username = "Fill username field";
            valid = false;
        }

        if (userForm.pwd.length < 8) {
            newErrorInfo.pwd = "Password must be at least 8 characters";
            valid = false;
        }

        if (userForm.pwd_repeat !== userForm.pwd) {
            newErrorInfo.pwd_repeat = "Passwords don't match";
            valid = false;
        }

        if (valid) {
            const createRes = await sendRequest({
                endpoint: "users",
                method: "POST",
                body: {
                    name: userForm.username,
                    fullname: userForm.fullname,
                    pwd: userForm.pwd,
                },
            });

            if ("error" in createRes) {
                if (createRes["error"].toLowerCase().includes("username"))
                    newErrorInfo.username = createRes["error"];
            } else {
                await tryLogin();

                setUserForm({ ...initialState });
            }
        }

        setErrorInfo(newErrorInfo);
    };

    const tryLogin = async () => {
        const newErrorInfo: User = { ...initialState };

        let valid = true;

        if (userForm.username.length === 0) {
            newErrorInfo.username = "Fill username field";
            valid = false;
        }

        if (userForm.pwd.length < 8) {
            newErrorInfo.pwd = "Invalid password";
            valid = false;
        }

        if (valid) {
            const res = await sendRequest({
                endpoint: "users/login",
                method: "POST",
                headers: {
                    Authorization: `Basic ${btoa(userForm.username + ":" + userForm.pwd)}`,
                },
            });

            if ("error" in res) {
                if (res["error"].toLowerCase().includes("user"))
                    newErrorInfo.username = "User not found";
                else newErrorInfo.pwd = "Wrong password";
            } else {
                const userInfo = await sendRequest({
                    endpoint: "users/verify",
                    method: "GET",
                });

                if ("error" in userInfo) {
                    window.alert(userInfo["error"]);
                } else {
                    dispatch(setUser(userInfo));
                    dispatch(setPage(Page.Home));
                }
            }
        }

        setErrorInfo(newErrorInfo);
    };

    return (
        <div className="mt-15 flex flex-row justify-end mx-auto w-6xl">
            <img src={sideImage} alt="img" />
            {mode === "signup" ? (
                <>
                    <div className="my-auto ml-32 min-w-96">
                        <h3 className="mb-4 text-4xl font-bold tracking-wide text-nowrap">
                            Create an account
                        </h3>
                        <p className="mb-12">Enter your details below</p>
                        <p className={"text-sm text-" + errorColor}>
                            {errorInfo.fullname}
                        </p>
                        <input
                            className={`pb-2 mb-10 w-full border-b-2 border-solid ${errorInfo.fullname.length === 0 ? "border-stone-300" : "border-" + errorColor} outline-none`}
                            placeholder="Name"
                            type="text"
                            value={userForm.fullname}
                            onChange={(e) =>
                                setUserForm((prev) => ({
                                    ...prev,
                                    fullname: e.target.value,
                                }))
                            }
                        />
                        <p className={"text-sm text-" + errorColor}>
                            {errorInfo.username}
                        </p>
                        <input
                            className={`mb-10 pb-2 w-full border-b-2 border-solid ${errorInfo.username.length === 0 ? "border-stone-300" : "border-" + errorColor} outline-none`}
                            placeholder="Username"
                            type="text"
                            value={userForm.username}
                            onChange={(e) =>
                                setUserForm((prev) => ({
                                    ...prev,
                                    username: e.target.value,
                                }))
                            }
                        />
                        <p className={"text-sm text-" + errorColor}>
                            {errorInfo.pwd}
                        </p>
                        <input
                            className={`mb-10 pb-2 w-full border-b-2 border-solid ${errorInfo.pwd.length === 0 ? "border-stone-300" : "border-" + errorColor} outline-none`}
                            placeholder="Password"
                            type="password"
                            value={userForm.pwd}
                            onChange={(e) =>
                                setUserForm((prev) => ({
                                    ...prev,
                                    pwd: e.target.value,
                                }))
                            }
                        />
                        <p className={"text-sm text-" + errorColor}>
                            {errorInfo.pwd_repeat}
                        </p>
                        <input
                            className={`mb-10 pb-2 w-full border-b-2 border-solid ${errorInfo.pwd_repeat.length === 0 ? "border-stone-300" : "border-" + errorColor} outline-none`}
                            placeholder="Repeat Password"
                            type="password"
                            value={userForm.pwd_repeat}
                            onChange={(e) =>
                                setUserForm((prev) => ({
                                    ...prev,
                                    pwd_repeat: e.target.value,
                                }))
                            }
                        />
                        <button
                            className="mb-8 bg-red-700 py-4 w-full text-white text-lg rounded-md cursor-pointer"
                            onClick={() => tryCreateUser()}
                        >
                            Create Account
                        </button>
                        <p className="text-gray-500">
                            Already have account?{" "}
                            <span
                                className="font-bold text-gray-600 underline cursor-pointer"
                                onClick={() => {
                                    setMode("login");
                                    setUserForm(initialState);
                                    setErrorInfo(initialState);
                                }}
                            >
                                Log in
                            </span>
                        </p>
                    </div>
                </>
            ) : (
                <>
                    <div className="my-auto ml-32 min-w-96">
                        <h3 className="mb-4 text-4xl font-bold tracking-wide text-nowrap">
                            Log in to Easy Trade
                        </h3>
                        <p className="mb-20">Enter your details below</p>
                        <p className={"text-sm text-" + errorColor}>
                            {errorInfo.username}
                        </p>
                        <input
                            className="mb-10 pb-2 w-full border-b-2 border-solid border-stone-300 outline-none"
                            placeholder="Username"
                            type="text"
                            value={userForm.username}
                            onChange={(e) =>
                                setUserForm((prev) => ({
                                    ...prev,
                                    username: e.target.value,
                                }))
                            }
                        />
                        <p className={"text-sm text-" + errorColor}>
                            {errorInfo.pwd}
                        </p>
                        <input
                            className="pb-2 w-full border-b-2 border-solid border-stone-300 outline-none"
                            placeholder="Password"
                            type="password"
                            value={userForm.pwd}
                            onChange={(e) =>
                                setUserForm((prev) => ({
                                    ...prev,
                                    pwd: e.target.value,
                                }))
                            }
                        />
                        <div className="flex flex-row items-center justify-between">
                            <button
                                className="mt-10 mb-8 bg-red-700 py-4 w-full text-white text-lg rounded-md cursor-pointer"
                                onClick={() => tryLogin()}
                            >
                                Log In
                            </button>
                            <p
                                className="ml-24 text-red-700 text-nowrap cursor-pointer"
                                onClick={() => {
                                    setMode("signup");
                                    setUserForm(initialState);
                                    setErrorInfo(initialState);
                                }}
                            >
                                Forgot Password?
                            </p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
