import Image from "next/image";

export default function AppDownloadSection() {
  return (
    <section className="my-14 rounded-2xl bg-green-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row xl:px-10">
          {/* Content */}
          <div className="text-center md:text-left">
            <h2 className="mb-3 font-serif text-3xl text-white sm:text-4xl">
              Get fresh groceries in minutes
            </h2>

            <p className="mb-6 max-w-md text-white/70">
              Download the Instacart app for exclusive deals, real-time
              tracking, and the freshest selection delivered right to your door.
            </p>

            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <button className="rounded-xl bg-white px-6 py-3 font-semibold text-green-950 transition-colors hover:bg-orange-100">
                App Store
              </button>

              <button className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/20">
                Google Play
              </button>
            </div>
          </div>

          {/* Image */}
          <Image
            src="/grocery-assets/delivery_truck.svg"
            alt="Delivery Truck"
            width={500}
            height={300}
            className="max-w-[240px] sm:max-w-[480px] xl:pr-10"
            priority
          />
        </div>
      </div>
    </section>
  );
}
