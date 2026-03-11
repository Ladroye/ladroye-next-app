const stats = [
  { value: "20+", label: "Années de service de confiance" },
  { value: "8 200+", label: "Biens vendus & loués" },
  { value: "7 800+", label: "Clients satisfaits" },
  { value: "1 200+", label: "Quartiers et communes couverts" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-gray-200">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-4">
              <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
