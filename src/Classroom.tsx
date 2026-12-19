import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, PencilLine, Play } from "lucide-react";
import { photo } from "./fx";
import { href } from "./nav";
import { SUBJECTS, type SubjectId } from "./quiz";
import { CENTRE } from "./site";
import { wants3D } from "./wants3d";
import type { Board } from "./board3d";

/** The chalkboard on the first screen. Wide screens get the live models; phones get pictures of the same models. */
export function Classroom({ onQuiz }: { onQuiz: (subject: SubjectId) => void }) {
  const [live, setLive] = useState(wants3D);
  const [still] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [at, setAt] = useState(1);
  const [playing, setPlaying] = useState(!still);
  const [held, setHeld] = useState(false);
  const all = SUBJECTS.map((_, i) => i);
  const index = ((at % SUBJECTS.length) + SUBJECTS.length) % SUBJECTS.length;
  const subject = SUBJECTS[index];
  const courses = CENTRE.courses.filter((c) => (subject.courses as readonly string[]).includes(c.id));

  const host = useRef<HTMLDivElement>(null);
  const board = useRef<Board | null>(null);
  const latest = useRef(index);
  latest.current = index;

  const choose = (next: number) => {
    setPlaying(false);
    setAt(next);
  };

  useEffect(() => {
    if (!live) return;
    let over = false;
    import("./board3d")
      .then(async ({ startBoard }) => {
        if (over || !host.current) return;
        const built = await startBoard(host.current, SUBJECTS.map((s) => s.id), choose, (step) => {
          setPlaying(false);
          setAt((n) => n + step);
        });
        if (over) return built.dispose();
        board.current = built;
        built.show(latest.current, all);
      })
      .catch(() => setLive(false));
    return () => {
      over = true;
      board.current?.dispose();
      board.current = null;
    };
  }, [live]);

  useEffect(() => {
    board.current?.show(index, all);
  }, [index]);

  useEffect(() => {
    if (!playing || held) return;
    const timer = setInterval(() => {
      const html = document.documentElement.classList;
      if (!document.hidden && !html.contains("intro") && !html.contains("looking")) setAt((n) => n + 1);
    }, 4200);
    return () => clearInterval(timer);
  }, [playing, held]);

  return (
    <div className="classroom" role="group" aria-label="Subjects we teach"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <div className="chips classroom-chips" role="group" aria-label="Subject">
        {SUBJECTS.map((s, i) => <button key={s.id} type="button" className="chip" aria-pressed={i === index} onClick={() => choose(i)}>{s.name}</button>)}
        {!still && (
          <button type="button" className="classroom-round" aria-label={playing ? "Pause the turning" : "Start turning"} title={playing ? "Pause" : "Play"} onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
          </button>
        )}
      </div>

      {live ? (
        <div ref={host} className="classroom-stage" aria-hidden />
      ) : (
        <img key={subject.id} className="classroom-flat" src={photo(`subject-${subject.id}`)} alt={`${subject.name} model on a chalkboard`} width={800} height={600} />
      )}

      <div className="classroom-card">
        <button type="button" className="classroom-round" aria-label="Previous subject" onClick={() => choose(at - 1)}><ChevronLeft aria-hidden /></button>
        <div key={subject.id} className="classroom-info" aria-live={playing ? "off" : "polite"}>
          <p className="text-2xl font-extrabold">{subject.name}</p>
          <p className="text-white/85">{subject.line}</p>
          <p className="classroom-courses">{courses.map((c) => <a key={c.id} href={href(`batches/?course=${c.id}`)}>{c.name}</a>)}</p>
        </div>
        <button type="button" className="classroom-round" aria-label="Next subject" onClick={() => choose(at + 1)}><ChevronRight aria-hidden /></button>
        <button type="button" className="btn btn-chalk classroom-quiz" onClick={() => { setPlaying(false); onQuiz(subject.id); }}><PencilLine size={18} aria-hidden />Try a 5 question test</button>
      </div>
    </div>
  );
}
