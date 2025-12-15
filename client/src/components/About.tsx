import sideImage from "./assets/about-side.jpg";
import activeImage from "./assets/about-active.png";
import saleImage from "./assets/about-sale.png";
import customerImage from "./assets/about-customers.png";
import anualImage from "./assets/about-annual.png";
import deliveryImage from "./assets/about-delivery.png";
import serviceImage from "./assets/about-service.png";
import guaranteeImage from "./assets/about-guarantee.png";

export default function About() {
    return (
        <div className="mx-auto w-6xl">
            <div className="mt-36 flex flex-row items-center">
                <div className="min-w-[525px] max-w-[525px] mr-20">
                    <h3 className="text-5xl mb-10">Our Story</h3>
                    <p>
                        Launced in 2015, Exclusive is South Asia’s premier
                        online shopping makterplace with an active presense in
                        Bangladesh. Supported by wide range of tailored
                        marketing, data and service solutions, Exclusive has
                        10,500 sallers and 300 brands and serves 3 millioons
                        customers across the region.
                        <br />
                        <br /> Exclusive has more than 1 Million products to
                        offer, growing at a very fast. Exclusive offers a
                        diverse assotment in categories ranging from consumer.
                    </p>
                </div>
                <img src={sideImage} alt="img" />
            </div>
            <div className="mt-32 flex flex-row w-full">
                <div className="flex flex-col items-center w-full py-7 border border-solid border-gray-300 rounded-md">
                    <img src={activeImage} alt="active" />
                    <p className="mt-4 mb-2 text-3xl font-bold tracking-wider">
                        10.5k
                    </p>
                    <p>Sellers active in our site</p>
                </div>
                <div className="flex flex-col items-center ml-7 w-full py-7 bg-red-400 rounded-md text-white">
                    <img src={saleImage} alt="active" />
                    <p className="mt-4 mb-2 text-3xl font-bold tracking-wider">
                        33k
                    </p>
                    <p>Monthly Product Sale</p>
                </div>
                <div className="flex flex-col items-center ml-7 w-full py-7 border border-solid border-gray-300 rounded-md">
                    <img src={customerImage} alt="active" />
                    <p className="mt-4 mb-2 text-3xl font-bold tracking-wider">
                        45.5k
                    </p>
                    <p>Customer active in our site</p>
                </div>
                <div className="flex flex-col items-center ml-7 w-full py-7 border border-solid border-gray-300 rounded-md">
                    <img src={anualImage} alt="active" />
                    <p className="mt-4 mb-2 text-3xl font-bold tracking-wider">
                        25k
                    </p>
                    <p>Anual gross sale in our site</p>
                </div>
            </div>
            <div className="mt-32 mb-40 flex flex-row justify-center w-full">
                <div className="flex flex-col items-center">
                    <img src={deliveryImage} alt="img" />
                    <p className="mt-6 mb-1 text-xl font-bold">
                        FREE AND FAST DELIVERY
                    </p>
                    <p>Free delivery for all orders over $140</p>
                </div>
                <div className="ml-24 flex flex-col items-center">
                    <img src={serviceImage} alt="img" />
                    <p className="mt-6 mb-1 text-xl font-bold">
                        24/7 CUSTOMER SERVICE
                    </p>
                    <p>Friendly 24/7 customer support</p>
                </div>
                <div className="flex flex-col items-center">
                    <img src={guaranteeImage} alt="img" />
                    <p className="mt-6 mb-1 text-xl font-bold">
                        MONEY BACK GUARANTEE
                    </p>
                    <p>We return money within 30 days</p>
                </div>
            </div>
        </div>
    );
}
