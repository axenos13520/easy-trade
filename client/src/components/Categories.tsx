const categories = [
    "Woman's Fashion",
    "Men's Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Toys",
    "Groceries & Pets",
    "Health & Beauty",
];

export default function Categories() {
    return (
        <div className="pt-10 pr-24 w-max text-nowrap border-r border-solid border-gray-300">
            {categories.map((c, i) => (
                <p
                    key={i}
                    className={`${i === 0 ? "" : "mt-4"} cursor-pointer`}
                >
                    {c}
                </p>
            ))}
        </div>
    );
}
