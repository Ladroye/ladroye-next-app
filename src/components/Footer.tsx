import Link from "next/link";

const footerLinks = {
  entreprise: [
    { label: "À propos", href: "#apropos" },
    { label: "Carrières", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Investisseurs", href: "#" },
  ],
  partenaires: [
    { label: "Le blog", href: "#" },
    { label: "Nos prix", href: "#" },
    { label: "Marketing", href: "#" },
    { label: "Référencement", href: "#" },
  ],
  services: [
    { label: "Acheter un bien", href: "#proprietes" },
    { label: "Gestion & Management", href: "#" },
    { label: "Vendre un bien", href: "#" },
    { label: "Évaluation de propriétés", href: "#" },
  ],
  suivez: [
    { label: "LinkedIn", href: "#" },
    { label: "Twitter", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top row: Newsletter + Links */}
        <div className="grid lg:grid-cols-5 gap-10 mb-16">
          {/* Newsletter */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-2">
              Restez informé avec
              <br />
              Ladroye Immobilier
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Recevez nos dernières offres directement dans votre boîte mail.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <button className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors">
                →
              </button>
            </div>
          </div>

          {/* Links columns */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-medium text-white text-sm mb-4">
                Entreprise
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.entreprise.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white text-sm mb-4">
                Partenaires
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.partenaires.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white text-sm mb-4">Services</h4>
              <ul className="space-y-2.5">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white text-sm mb-4">
                Suivez-nous
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.suivez.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Ladroye Immobilier. Tous droits
            réservés.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">
              Mentions légales
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>

        {/* Large brand name */}
        <div className="mt-10 -mb-4 overflow-hidden">
          <p className="text-6xl md:text-8xl lg:text-[120px] font-bold text-gray-800/50 leading-none tracking-tight select-none">
            Ladroye
          </p>
        </div>
      </div>
    </footer>
  );
}
