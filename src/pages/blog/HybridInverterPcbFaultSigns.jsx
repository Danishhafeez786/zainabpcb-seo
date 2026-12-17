import { Link } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import businessInfo from "../../data/businessInfo";

const HybridInverterPcbFaultSigns = () => {
  const whatsappUrl = `https://wa.me/${
    businessInfo.whatsapp
  }?text=${encodeURIComponent(
    "Hello, I have a question about a single-phase hybrid inverter PCB issue in Lahore."
  )}`;

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link className="hover:text-blue-700" to="/">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link className="hover:text-blue-700" to="/services">
              Repair services
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-700">
            Hybrid inverter PCB guide
          </li>
        </ol>
      </nav>

      <header className="mt-10 border-b border-slate-200 pb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
          Repair guide · Lahore
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
          Hybrid Inverter PCB Fault Signs: When to Seek Professional Diagnosis
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          A warning or change in inverter behaviour can have several possible
          causes. Learn what information to note and when to ask a qualified
          technician to assess a single-phase hybrid inverter PCB.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          General information from Zainab PCB Repairing &amp; Training; it is
          not a diagnosis of a specific inverter.
        </p>
      </header>

      <div className="mt-10 space-y-8 text-base leading-8 text-slate-700">
        <section>
          <h2 className="text-2xl font-bold text-slate-900">
            Signs that may need a technician&apos;s assessment
          </h2>
          <p className="mt-3">
            An inverter that displays a recurring warning, shuts down
            unexpectedly, does not start as expected, or behaves differently
            during charging or output may need professional attention. These
            symptoms do not prove that the PCB is faulty. Battery condition,
            settings, connected equipment, wiring, and other parts of the system
            can also be involved.
          </p>
          <p className="mt-3">
            A PCB repair decision should follow an assessment of the reported
            symptoms and the board. Avoid replacing a board based on a warning
            message alone.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">
            What to note before contacting a repair technician
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>The inverter make and model shown on its external label.</li>
            <li>The exact warning or error code shown on the display.</li>
            <li>When the symptom started and what the inverter was doing.</li>
            <li>
              Any recent change to the system that you already know about.
            </li>
          </ul>
          <p className="mt-3">
            You do not need to open the inverter to collect this information.
            Share the details by phone or WhatsApp and confirm service
            availability before visiting.
          </p>
        </section>

        <aside className="rounded-2xl border-l-4 border-amber-500 bg-amber-50 p-5 text-slate-800">
          <h2 className="text-xl font-bold">Electrical safety</h2>
          <p className="mt-2">
            Do not open the inverter or touch its PCB. Electrical equipment may
            contain hazardous voltages even when it appears switched off. If
            there is smoke, sparking, or a burning smell, keep away from the
            equipment and contact a qualified professional.
          </p>
        </aside>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">
            What happens during a professional PCB assessment?
          </h2>
          <p className="mt-3">
            A technician first considers the reported symptoms and whether the
            board is within the repair service scope. The PCB can then be
            inspected and tested to identify whether the fault is on the board
            or elsewhere in the system. Repair options, charges, and
            availability should be discussed after the assessment; they can
            vary by board and fault.
          </p>
          <p className="mt-3">
            Zainab PCB&apos;s confirmed repair scope is single-phase hybrid
            inverter PCB diagnosis and repair in Lahore. Other inverter types
            and repair locations are not promised by this guide.
          </p>
        </section>

        <section className="rounded-2xl bg-slate-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Need a hybrid inverter PCB assessment in Lahore?
          </h2>
          <p className="mt-3">
            Contact us with the inverter make, model, and reported symptoms.
            We&apos;ll discuss whether the board fits our confirmed service
            scope.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
              href={`tel:${businessInfo.phoneInternational}`}
            >
              <Phone size={18} aria-hidden="true" />
              Call {businessInfo.phone}
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-700 px-5 py-3 font-semibold text-green-800 hover:bg-green-50"
              href={whatsappUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
          <div className="mt-6 flex flex-col gap-3 text-sm sm:flex-row sm:gap-6">
            <Link
              className="font-semibold text-blue-700 hover:text-blue-900"
              to="/hybrid-inverter-pcb-repair"
            >
              Hybrid inverter PCB repair service
            </Link>
            <Link
              className="font-semibold text-blue-700 hover:text-blue-900"
              to="/courses/hybrid"
            >
              Hybrid inverter repair course
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
};

export default HybridInverterPcbFaultSigns;
