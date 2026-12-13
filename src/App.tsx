import { useState, type FormEvent } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { batchesFor, enquiryMessage, whatsappUrl } from "./logic.js";
import { CENTRE, DEVELOPER } from "./site";

type Batch = (typeof CENTRE.batches)[number];

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CENTRE.mapQuery)}`;
const ask = whatsappUrl(CENTRE.phone, `Hello ${CENTRE.name}, I want to know about admission.`);

export default function App() {
  const [courseId, setCourseId] = useState(CENTRE.courses[0].id);
  const course = CENTRE.courses.find((c) => c.id === courseId)!;
  const batches = batchesFor(CENTRE.batches, courseId) as Batch[];
  const [batchName, setBatchName] = useState("");
  const chosen = batches.find((b) => b.name === batchName) ?? batches[0];

  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const text = enquiryMessage(CENTRE.name, {
      student: data.student, note: data.note, course: course.name, batch: `${chosen.name}, ${chosen.days}, ${chosen.time}`,
    });
    window.open(whatsappUrl(CENTRE.phone, text), "_blank", "noopener");
  }

  return (
    <>
      <p className="bg-chalk px-4 py-2 text-center text-sm font-semibold text-board">
        Sample website. Names, batches and address are placeholders.
      </p>

      <div className="bg-board text-white">
        <header className="wrap flex items-center justify-between gap-3 py-4">
          <a href="#top" className="text-xl font-extrabold">{CENTRE.name}</a>
          <nav className="hidden gap-6 md:flex">
            <a href="#batches">Courses and batches</a><a href="#results">Results</a><a href="#visit">Visit</a>
          </nav>
          <a className="btn btn-chalk" href="#enquire">Enquire</a>
        </header>

        <section id="top" className="wrap grid items-center gap-12 pb-14 pt-8 md:pb-24 md:pt-16 lg:grid-cols-[3fr_2fr]">
          <div>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-none tracking-tight text-balance md:text-7xl">
            Padhai that stays in the <span className="text-chalk">head</span>, not only in the notebook
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            {CENTRE.tagline}. Pick your class, see the batch timings and ask about a demo class.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-chalk" href="#batches">See batch timings</a>
            <a className="btn btn-ghost" href={ask} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />Ask on WhatsApp</a>
          </div>
          </div>
          <div className="hidden rounded-2xl border-2 border-dashed border-white/30 p-6 lg:block">
            <h2 className="text-xl font-bold text-chalk">Timetable</h2>
            <ul className="mt-2 divide-y divide-white/15">
              {CENTRE.batches.map((b) => (
                <li key={b.course + b.name} className="flex items-baseline justify-between gap-4 py-3">
                  <span>{CENTRE.courses.find((c) => c.id === b.course)?.name}</span>
                  <span className="text-right text-white/75 tabular-nums">{b.days}<br />{b.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <main>
        <section id="batches" className="wrap py-12">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Find your batch</h2>
          <div role="group" aria-label="Course" className="mt-5 flex flex-wrap gap-2">
            {CENTRE.courses.map((c) => (
              <button key={c.id} className="btn aria-pressed:border-board aria-pressed:bg-board aria-pressed:text-white"
                aria-pressed={c.id === courseId} onClick={() => { setCourseId(c.id); setBatchName(""); }}>
                {c.name}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[3fr_2fr]">
            <div>
              <p className="text-lg text-muted">{course.text}</p>
              <ul className="mt-4 border-t-2 border-board">
                {batches.map((b) => (
                  <li key={b.name} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:items-center">
                    <div>
                      <h3 className="font-bold">{b.name}</h3>
                      <p className="text-muted">{b.days}</p>
                    </div>
                    <p className="text-xl font-bold tabular-nums">{b.time}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-muted">Fees: ask on WhatsApp or visit the centre.</p>
            </div>

            <form id="enquire" onSubmit={send} className="grid scroll-mt-4 content-start gap-4 rounded-2xl border-2 border-board bg-white p-5 sm:p-6">
              <h3 className="text-xl font-extrabold">Admission enquiry: {course.name}</h3>
              <label className="label">Student name
                <input className="field" name="student" required maxLength={60} pattern=".*\S.*" autoComplete="name" />
              </label>
              <label className="label">Batch
                <select className="field" value={chosen.name} onChange={(e) => setBatchName(e.target.value)}>
                  {batches.map((b) => <option key={b.name}>{b.name}</option>)}
                </select>
              </label>
              <label className="label">Question (optional)
                <textarea className="field min-h-20 py-2" name="note" maxLength={300} />
              </label>
              <button className="btn btn-chalk" type="submit"><MessageCircle size={18} aria-hidden />Send on WhatsApp</button>
              <p className="text-sm text-muted">Opens WhatsApp with your details filled in. This website stores nothing.</p>
            </form>
          </div>
        </section>

        <section className="bg-chalk/35 py-12">
          <dl className="wrap grid gap-8 md:grid-cols-3">
            {CENTRE.points.map(([title, text]) => (
              <div key={title}>
                <dt className="text-2xl font-extrabold">{title}</dt>
                <dd className="mt-1 text-lg">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="results" className="wrap py-12">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Our results</h2>
          <p className="mt-2 text-muted">Space for your real students, shown with their permission.</p>
          <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="grid aspect-square place-content-center rounded-2xl border-2 border-dashed border-line p-4 text-center text-muted">
                <span className="font-bold">Student photo</span>
                <span className="text-sm">Name, exam, marks</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="visit" className="wrap pb-14">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Visit the centre</h2>
          <p className="mt-3 text-muted">{CENTRE.address}</p>
          <a className="btn mt-4" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Open in Google Maps</a>
        </section>
      </main>

      <footer className="bg-board pb-24 pt-6 text-sm text-white/80 md:pb-6">
        <div className="wrap flex flex-wrap justify-between gap-3">
          <p>{CENTRE.name}, {CENTRE.tagline}</p>
          <p>
            Website by {DEVELOPER.phone
              ? <a className="font-bold text-chalk underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${CENTRE.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a>
              : <span className="font-bold">{DEVELOPER.name}</span>}
          </p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {CENTRE.phone && <a className="btn flex-1" href={`tel:+91${CENTRE.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn flex-1" href={ask} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <a className="btn btn-chalk flex-1" href="#enquire">Enquire</a>
      </nav>
    </>
  );
}
