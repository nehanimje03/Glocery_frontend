import { Truck, Leaf, Clock, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Orders over $20",
  },
  {
    icon: Leaf,
    title: "100% Organic",
    description: "Certified products",
  },
  {
    icon: Clock,
    title: "Same Day",
    description: "Express delivery",
  },
  {
    icon: ShieldCheck,
    title: "Secure Pay",
    description: "Safe checkout",
  },
];

export default function FeatureBar() {
  return (
    <section className="rounded-xl border border-app-border/80 bg-white py-5">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex items-center gap-3 py-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-app-cream">
                  <Icon className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-app-green">
                    {feature.title}
                  </p>

                  <p className="text-xs text-app-text-light">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
