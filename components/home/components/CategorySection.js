import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    name: "Fruits & Vegetables",
    slug: "fruits-vegetables",
    image: "/grocery-assets/fruits_vegetables.png",
  },
  {
    name: "Personal Care",
    slug: "personal-care",
    image: "/grocery-assets/personal_care.png",
  },
  {
    name: "Pantry Staples",
    slug: "pantry-staples",
    image: "/grocery-assets/pantry_staples.png",
  },
  {
    name: "Bakery",
    slug: "bakery",
    image: "/grocery-assets/bakery.png",
  },
  {
    name: "Beverages",
    slug: "beverages",
    image: "/grocery-assets/drinks.png",
  },
  {
    name: "Meat & Seafood",
    slug: "meat-seafood",
    image: "/grocery-assets/meat_seafood.png",
  },
  {
    name: "Snacks",
    slug: "snacks",
    image: "/grocery-assets/snacks.png",
  },
  {
    name: "Frozen Foods",
    slug: "frozen-foods",
    image: "/grocery-assets/frozen_foods.png",
  },
  {
    name: "Baby Care",
    slug: "baby-care",
    image: "/grocery-assets/baby_care.png",
  },
  {
    name: "Dairy & Eggs",
    slug: "dairy-eggs",
    image: "/grocery-assets/dairy_eggs.png",
  },
];

export default function CategoriesSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto">
        <div>
          <h2 className="text-2xl font-semibold">Browse Categories</h2>

          <p className="mt-1 text-sm text-app-text-light">
            Find exactly what you need using
          </p>
        </div>

        <div className="mt-8 flex items-center overflow-x-scroll no-scrollbar">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="group flex flex-col items-center gap-3 p-4"
            >
              <div className="size-18 overflow-hidden rounded-2xl bg-orange-100 transition-all group-hover:ring-2 ring-orange-300/75 sm:size-26 sm:p-2">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={120}
                  height={120}
                  className="h-full w-full rounded-full object-contain transition-all"
                />
              </div>

              <span className="text-center text-xs font-medium leading-tight text-zinc-600">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
