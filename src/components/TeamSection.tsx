const agents = [
  {
    name: "Sophie",
    role: "Agents",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop&crop=face",
  },
  {
    name: "Thomas",
    role: "Agents",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop&crop=face",
  },
  {
    name: "Camille",
    role: "Agents",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop&crop=face",
  },
  {
    name: "Lucas",
    role: "Agents",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop&crop=face",
  },
];

export default function TeamSection() {
  return (
    <section id="equipe" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Featured + badge */}
          <div className="bg-primary/5 rounded-3xl p-8 lg:p-10">
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-6">
              Notre équipe
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Des solutions immobilières stratégiques pour des investissements
              intelligents
            </h2>
            <p className="text-gray-500 mb-8">
              Engagés à accompagner chaque client dans ses décisions
              immobilières avec expertise et transparence.
            </p>

            {/* Featured person */}
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full bg-cover bg-center border-2 border-white shadow-md"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop&crop=face')",
                }}
              />
              <div>
                <div className="font-semibold text-gray-900">
                  Dianne Ladroye
                </div>
                <div className="text-sm text-gray-500">Directrice</div>
              </div>
            </div>
          </div>

          {/* Right - Agents + title */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Rencontrez nos agents experts dédiés
            </h3>
            <p className="text-gray-500 mb-10">
              Nos agents immobiliers expérimentés sont prêts à vous aider à
              trouver votre bien idéal ou à valoriser votre propriété.
            </p>

            {/* Agent grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {agents.map((agent) => (
                <div key={agent.name} className="text-center">
                  <div
                    className="w-20 h-20 mx-auto rounded-full bg-cover bg-center mb-3 border-2 border-gray-100"
                    style={{ backgroundImage: `url('${agent.photo}')` }}
                  />
                  <div className="font-medium text-gray-900 text-sm">
                    {agent.name}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {agent.role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
