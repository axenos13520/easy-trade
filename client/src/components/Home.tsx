import Categories from "./Categories";
import bannerImage from "./assets/tmp.jpg";

export default function Home() {
    return (
        <div className="mx-auto flex flex-row w-6xl overflow-hidden">
            <Categories />
            <img
                className="pt-10 pl-11 ml-auto"
                src={bannerImage}
                alt="banner"
            />
        </div>
    );
}
