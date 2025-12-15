import searchIcon from "./assets/search.svg";

export default function Search() {
    return (
        <div className="flex flex-row items-center p-2 text-sm bg-orange-50 rounded-md">
            <input
                className="mx-2 outline-none"
                placeholder="What are you looking for?"
                type="text"
            />
            <img className="cursor-pointer" src={searchIcon} alt="search" />
        </div>
    );
}
