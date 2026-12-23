import { Star } from "lucide-react";
import { STORE_INFO } from "@/lib/menu-data";

export default function Reviews() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-charcoal">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-1 mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-yellow-400 fill-yellow-400 opacity-50"}`}
              />
            ))}
            <span className="ml-2 text-gray-600 font-medium">
              {STORE_INFO.rating} · {STORE_INFO.reviewCount}+ reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STORE_INFO.reviews.map((r, idx) => (
            <div key={idx} className="card p-5">
              <div className="flex gap-0.5 mb-3">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                &ldquo;{r.text}&rdquo;
              </p>
              <p className="font-semibold text-sm text-charcoal">— {r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
