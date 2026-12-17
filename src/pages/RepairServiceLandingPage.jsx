import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";
import businessInfo from "../data/businessInfo";

const RepairServiceLandingPage = ({ service }) => {
  const whatsappUrl = `https://wa.me/${
    businessInfo.whatsapp
  }?text=${encodeURIComponent(service.whatsappMessage)}`;

  return (
    <div className="overflow-hidden">
      <section className="bg-slate-950 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link className="hover:text-white" to="/">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link className="hover:text-white" to="/services">
                  Repair services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-200">
                {service.title}
              </li>
            </ol>
          </nav>

          <div className="mt-12 max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-200">
              <MapPin size={16} aria-hidden="true" />
              PCB repair service in Lahore
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              {service.intro}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-500"
                href={`tel:${businessInfo.phoneInternational}`}
              >
                <Phone size={18} aria-hidden="true" />
                Call {businessInfo.phone}
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-400/60 px-6 py-4 font-semibold text-green-200 transition hover:bg-green-500 hover:text-white"
                href={whatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp about this repair
              </a>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Please contact us before visiting to confirm the model and service
              availability.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_0.8fr] lg:px-8">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              Service scope
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {service.scopeTitle}
            </h2>
            <p className="mt-5 max-w-3xl leading-7 text-slate-600">
              {service.scopeDescription}
            </p>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {service.scopeItems.map((item) => (
                <li className="flex items-start gap-3" key={item}>
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-blue-700"
                    size={20}
                    aria-hidden="true"
                  />
                  <span className="leading-6 text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-3xl bg-slate-50 p-7 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              Repair service area
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Repair enquiries are for Lahore. Online training availability is
              separate and does not mean repair service is offered nationwide.
            </p>
            <Link
              className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900"
              to="/contact"
            >
              Contact and location details
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      <section className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              What to expect
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Discuss the PCB repair step by step
            </h2>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {service.process.map((step, index) => (
              <li
                className="rounded-2xl border border-slate-200 bg-white p-6"
                key={step.title}
              >
                <span className="text-sm font-bold text-blue-700">
                  STEP 0{index + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900">
            Frequently asked questions
          </h2>
          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {service.faqs.map((faq) => (
              <details className="py-5" key={faq.question}>
                <summary className="cursor-pointer font-semibold text-slate-900">
                  {faq.question}
                </summary>
                <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-800 py-14 text-white md:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Need help with a PCB repair in Lahore?
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-blue-100">
              Contact Zainab PCB with the model and fault details to discuss
              whether this repair is within scope.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-blue-800 hover:bg-blue-50"
              href={`tel:${businessInfo.phoneInternational}`}
            >
              <Phone size={18} aria-hidden="true" />
              Call
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/60 px-5 py-3 font-semibold text-white hover:bg-white/10"
              href={whatsappUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <Link
            className="font-semibold text-blue-700 hover:text-blue-900"
            to="/services"
          >
            View all PCB repair services
          </Link>
          <Link
            className="font-semibold text-blue-700 hover:text-blue-900"
            to={service.coursePath}
          >
            {service.courseLinkText}
          </Link>
          {service.articlePath && (
            <Link
              className="font-semibold text-blue-700 hover:text-blue-900"
              to={service.articlePath}
            >
              {service.articleLinkText}
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default RepairServiceLandingPage;
