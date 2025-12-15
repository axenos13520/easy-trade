import sendIcon from "./assets/send.svg";
import appImage from "./assets/app.png";
import facebookIcon from "./assets/facebook.svg";
import twitterIcon from "./assets/twitter.svg";
import instagramIcon from "./assets/instagram.svg";
import linkedinIcon from "./assets/linkedin.svg";

export default function Footer() {
    return (
        <div className="mt-24 flex flex-row justify-center py-20 w-svw bg-black text-white">
            <div>
                <p>
                    <span className="text-xl font-bold">Exclusive</span>
                    <br />
                    <br />
                    <span className="text-lg font-bold">Subscribe</span>
                    <br />
                    <br />
                    Get 10% off your first order
                </p>
                <div className="flex flex-row items-center mt-4 p-2 border-2 border-solid border-white rounded-md">
                    <input
                        className="ml-2 w-40 outline-none"
                        placeholder="Enter your email"
                        type="text"
                    />
                    <img className="cursor-pointer" src={sendIcon} alt="send" />
                </div>
            </div>
            <p className="ml-20">
                <span className="text-xl font-bold">Support</span>
                <br />
                <br />
                111 Bijoy sarani, Dhaka,
                <br /> DH 1515, Bangladesh.
                <br />
                <br />
                exclusive@gmail.com
                <br />
                <br />
                +88015-88888-9999
            </p>
            <div className="ml-20">
                <p className="text-xl font-bold">Account</p>
                <p className="mt-6">My Account</p>
                <p className="mt-4">Login / Register</p>
                <p className="mt-4">Cart</p>
                <p className="mt-4">Wishlist</p>
                <p className="mt-4">Shop</p>
            </div>
            <div className="ml-20">
                <p className="text-xl font-bold">Quick Link</p>
                <p className="mt-6">Privacy Policy</p>
                <p className="mt-4">Terms Of Use</p>
                <p className="mt-4">FAQ</p>
                <p className="mt-4">Contact</p>
            </div>
            <div className="ml-20">
                <p className="text-xl font-bold">Download App</p>
                <p className="mt-6 text-sm text-gray-400">
                    Save $3 with App New User Only
                </p>
                <img className="mt-2 w-full" src={appImage} alt="app" />
                <div className="mt-8 flex flex-row">
                    <img
                        className="cursor-pointer"
                        src={facebookIcon}
                        alt="ico"
                    />
                    <img
                        className="ml-8 cursor-pointer"
                        src={twitterIcon}
                        alt="ico"
                    />
                    <img
                        className="ml-8 cursor-pointer"
                        src={instagramIcon}
                        alt="ico"
                    />
                    <img
                        className="ml-8 cursor-pointer"
                        src={linkedinIcon}
                        alt="ico"
                    />
                </div>
            </div>
        </div>
    );
}
