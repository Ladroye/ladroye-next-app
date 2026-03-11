"use client";

import { useState } from "react";
import Link from "next/link";

const tabs = ["Basique", "Vente", "Autres"];

const faqs = [
  {
    number: 1,
    question: "Quel est le processus pour acheter un bien avec Ladroye Immobilier ?",
    answer:
      "Nous commençons par un entretien pour comprendre vos besoins. Ensuite, sélection de biens, visites, et accompagnement jusqu'à la signature.",
    tab: "Basique",
  },
  {
    number: 2,
    question: "Puis-je confier la vente de mon bien à votre agence ?",
    answer:
      "Oui, nous offrons un service complet : estimation gratuite, photos pro, diffusion sur les portails, visites et négociation.",
    tab: "Vente",
  },
  {
    number: 3,
    question: "Proposez-vous des services de gestion locative ?",
    answer:
      "Oui, nous gérons tout : recherche de locataires, rédaction du bail, états des lieux, suivi des loyers et gestion des travaux.",
    tab: "Autres",
  },
  {
    number: 4,
    question: "Quels documents sont nécessaires pour acheter un bien ?",
    answer:
      "Pièce d'identité, justificatifs de revenus, avis d'imposition, accord de principe bancaire et justificatif de domicile.",
    tab: "Basique",
  },
  {
    number: 5,
    question: "Comment déterminez-vous la valeur d'un bien ?",
    answer:
      "Estimation basée sur le marché local, les caractéristiques du bien et les transactions récentes dans le quartier.",
    tab: "Vente",
  },
  {
    number: 6,
    question: "Y a-t-il des frais pour utiliser vos services ?",
    answer:
      "L'estimation est gratuite. Nos honoraires sont transparents et détaillés dans le mandat.",
    tab: "Basique",
  },
];

export default function FAQ() {
  const [activeTab, setActiveTab] = useState("Basique");

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Vos questions,
              <br />
              nos réponses
            </h2>
            <p className="text-gray-500 max-w-md">
              Nous avons compilé les réponses aux questions les plus courantes.
              Besoin d&apos;aide ? Contactez-nous.
            </p>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white text-sm font-medium rounded-full hover:bg-primary-dark transition-colors shrink-0"
          >
            Nous contacter
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 text-sm font-medium rounded-full border transition-colors ${
                activeTab === tab
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* FAQ grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {faqs.map((faq) => (
            <div
              key={faq.number}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-sm transition-shadow"
            >
              <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold mb-4">
                {faq.number}
              </div>
              <h3 className="font-semibold text-gray-900 text-[15px] mb-2 leading-snug">
                {faq.question}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        {/* See all */}
        <div className="text-center mt-10">
          <button className="px-6 py-2.5 text-sm font-medium text-primary border border-primary rounded-full hover:bg-primary/5 transition-colors">
            Voir toutes les questions
          </button>
        </div>
      </div>
    </section>
  );
}
