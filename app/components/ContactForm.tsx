"use client";

import { useState } from "react";
import { Send, CheckCircle, Loader2, AlertCircle } from "lucide-react";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "575e5c19-4679-4458-9ced-aa8bffb68cd9";

interface FormDataValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormDataValues>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formDataObj = new FormData(e.currentTarget);
    formDataObj.append("access_key", WEB3FORMS_ACCESS_KEY);
    formDataObj.append("subject", "Nouveau message depuis SOLUTIC.TECH");
    formDataObj.append("from_name", `${formData.name} via SOLUTIC.TECH`);
    formDataObj.append("replyto", formData.email);
    formDataObj.append("to", "charles.lobandji@solutic.tech");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: formDataObj,
      });

      const data = await response.json();

      // eslint-disable-next-line no-console
      console.log("Web3Forms response:", data);

      if (data.success) {
        setIsSubmitted(true);
      } else {
        setError(
          data.message ||
            "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement."
        );
      }
    } catch {
      setError(
        "Impossible d'envoyer le message pour le moment. Veuillez réessayer plus tard ou nous contacter par téléphone."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-xl sm:rounded-2xl p-8 md:p-12 shadow-lg border border-slate-100 text-center h-full flex flex-col items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <CheckCircle className="text-green-600" size={40} />
        </div>
        <h3 className="text-2xl font-bold text-solutic-black mb-4">
          Message envoyé !
        </h3>
        <p className="text-solutic-gray">
          Merci de nous avoir contactés. Notre équipe vous répondra dans les
          plus brefs délais.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 md:p-10 shadow-lg border border-slate-100"
    >
      <h3 className="text-xl sm:text-2xl font-bold text-solutic-black mb-5 sm:mb-6">
        Envoyer un message
      </h3>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex items-start gap-3">
          <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={20} />
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      <div className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-solutic-black mb-2"
            >
              Nom complet *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-solutic-teal focus:ring-2 focus:ring-solutic-teal/20 outline-none transition-all"
              placeholder="Votre nom"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-solutic-black mb-2"
            >
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-solutic-teal focus:ring-2 focus:ring-solutic-teal/20 outline-none transition-all"
              placeholder="votre@email.com"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-solutic-black mb-2"
            >
              Téléphone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-solutic-teal focus:ring-2 focus:ring-solutic-teal/20 outline-none transition-all"
              placeholder="+243 ..."
            />
          </div>
          <div>
            <label
              htmlFor="company"
              className="block text-sm font-medium text-solutic-black mb-2"
            >
              Entreprise
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-solutic-teal focus:ring-2 focus:ring-solutic-teal/20 outline-none transition-all"
              placeholder="Nom de votre entreprise"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-sm font-medium text-solutic-black mb-2"
          >
            Service concerné
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-solutic-teal focus:ring-2 focus:ring-solutic-teal/20 outline-none transition-all bg-white"
          >
            <option value="">Sélectionnez un service</option>
            <option value="gestion-projets">
              Gestion des projets informatiques
            </option>
            <option value="optimisation">Conseil en optimisation</option>
            <option value="services-it">Gestion des services IT</option>
            <option value="integration">Intégration de systèmes</option>
            <option value="genie-logiciel">Génie logiciel</option>
            <option value="infogerance">Infogérance</option>
            <option value="formations">Formations</option>
            <option value="accessoires">Vente d&apos;accessoires</option>
            <option value="autre">Autre</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-solutic-black mb-2"
          >
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-solutic-teal focus:ring-2 focus:ring-solutic-teal/20 outline-none transition-all resize-none"
            placeholder="Décrivez votre projet ou votre besoin..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white gradient-bg rounded-full hover:shadow-xl hover:shadow-solutic-red/25 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              Envoyer le message
              <Send size={18} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
