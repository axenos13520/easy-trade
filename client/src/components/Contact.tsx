import phoneIcon from "./assets/phone.svg";
import mailIcon from "./assets/mail.svg";

export default function Contact() {
    return (
        <div className="mt-20 flex flex-row mx-auto w-6xl">
            <div className="p-10 max-w-1/3 shadow-lg shadow-rose-50 rounded-md">
                <div className="flex flex-row items-center">
                    <img src={phoneIcon} alt="phone" />
                    <p className="ml-5 font-bold text-xl">Call To Us</p>
                </div>
                <p className="mt-6 text-lg">
                    We are available 24/7, 7 days a week.
                    <br />
                    <br />
                    Phone: +8801611112222
                </p>
                <div className="my-8 min-x-full h-0.5 bg-stone-400"></div>
                <div className="flex flex-row items-center">
                    <img src={mailIcon} alt="mail" />
                    <p className="ml-5 font-bold text-xl">Write To Us</p>
                </div>
                <p className="mt-6 text-lg">
                    Fill out our form and we will contact you within 24 hours.
                    <br />
                    <br />
                    Emails: customer@exclusive.com
                    <br />
                    <br />
                    Emails: support@exclusive.com
                </p>
            </div>
            <div className="flex flex-col p-10 ml-7 w-full shadow-lg shadow-rose-50 rounded-md">
                <div className="flex flex-row">
                    <input
                        className="p-4 w-full bg-rose-50 rounded-md outline-none"
                        placeholder="Your Name *"
                        type="text"
                    />
                    <input
                        className="p-4 ml-4 w-full bg-rose-50 rounded-md outline-none"
                        placeholder="Your Email *"
                        type="text"
                    />
                    <input
                        className="p-4 ml-4 w-full bg-rose-50 rounded-md outline-none"
                        placeholder="Your Phone *"
                        type="text"
                    />
                </div>
                <textarea
                    className="p-4 mt-8 h-64 w-full bg-rose-50 rounded-md outline-none"
                    placeholder="Your Message"
                />
                <button className="px-12 py-4 ml-auto mt-10 bg-red-700 text-white font-bold rounded-md cursor-pointer">
                    Send Message
                </button>
            </div>
        </div>
    );
}
