import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Ce que disent nos clients
            <br />
            de Ladroye Immobilier
          </h2>
          {/* Avatars */}
          <div className="flex justify-center -space-x-2 mt-5 mb-3">
            {["photo-1573496359142-b8d87734a5a2", "photo-1472099645785-5658abf4ff4e", "photo-1580489944761-15a19d654956"].map((id) => (
              <div
                key={id}
                className="w-10 h-10 rounded-full bg-cover bg-center border-2 border-white"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/${id}?q=80&w=80&auto=format&fit=crop&crop=face')`,
                }}
              />
            ))}
          </div>
          <p className="text-sm text-gray-400">
            La confiance de centaines de propriétaires et locataires heureux
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Testimonial 1 */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">
                Témoignage client
              </p>
              <p className="text-lg text-gray-800 leading-relaxed">
                &ldquo;Ladroye Immobilier a rendu mon achat immobilier simple et
                agréable. Tout s&apos;est passé en douceur du début à la
                fin.&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-1 text-sm text-gray-500">
                — Amandine Müller, acheteuse
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">
                Témoignage client
              </p>
              <p className="text-lg text-gray-800 leading-relaxed">
                &ldquo;Grâce à Ladroye Immobilier, j&apos;ai pu me concentrer
                sur mon activité pendant qu&apos;ils géraient toutes les
                démarches. Un vrai professionnalisme et un service
                remarquable.&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-1 text-sm text-gray-500">
                — Daniel Sabbatini
              </div>
            </div>
          </div>

          {/* Right stat card */}
          <div className="flex flex-col justify-center">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 text-center">
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-6">
                Faits marquants
              </p>
              <div className="text-7xl md:text-8xl font-bold text-primary mb-4">
                94%
              </div>
              <p className="text-gray-600 text-lg max-w-xs mx-auto">
                de nos clients recommanderaient Ladroye Immobilier à leurs
                proches et leur famille.
              </p>
              <div className="flex justify-center gap-1 mt-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
