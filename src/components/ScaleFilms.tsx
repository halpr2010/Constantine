"use client";

import { useId, useState } from "react";
import MediaSlot from "@/components/MediaSlot";
import Reveal from "@/components/Reveal";

/**
 * #scale, gym vertical — the two narrated demo films (28 Nov 2026).
 *
 * The frame in #scale was held open for footage (§4d "Hero walkthrough"). The
 * gym vertical now has two films for it, so in that vertical the block becomes
 * the films: same id, same ground, same composition as HeroStat (a narrow copy
 * column on the left, the frame running off the right edge), with the column
 * carrying the two films as tabs. Museums and retail keep HeroStat's pending
 * slot until they have footage of their own.
 *
 * HONESTY (§9, §4d rule 2). Both films are rendered: the gym, the members and
 * every event in them are simulated, and parts of them were generated. They
 * are shown as illustrative demos and the caption under the column says so in
 * plain words, every time either film is on screen. Nothing on this block
 * presents them as footage from a venue.
 *
 * PLAYBACK. Film mode on MediaSlot: poster until pressed, then once with sound
 * and controls. A narrated clip muted on a loop says nothing, and one that
 * starts talking on scroll is worse. Switching tabs remounts the slot (keyed on
 * the clip), so the other film always starts from its own poster.
 */

type Film = {
  id: string;
  label: string;
  question: string;
  length: string;
  src: string;
  poster: string;
  alt: string;
};

const FILMS: Film[] = [
  {
    id: "behaviour",
    label: "Member behaviour",
    question: "What do we know about our gym members’ behaviour?",
    length: "1:23",
    src: "/films/launch-demo.mp4",
    poster: "/films/launch-demo-poster.jpg",
    alt: "Demo film with voiceover: Constantine maps a simulated gym floor, reads equipment use and wait times, tests a new layout and links it to club retention",
  },
  {
    id: "safety",
    label: "Health & safety",
    question: "How can we detect health and safety issues in our gym?",
    length: "1:26",
    src: "/films/health-safety-demo.mp4",
    poster: "/films/health-safety-demo-poster.jpg",
    alt: "Demo film with voiceover: Constantine screens every camera on a simulated gym floor, flags a fall and a possible tailgate, and passes a short clip to a human reviewer who decides",
  },
];

export default function ScaleFilms() {
  const uid = useId();
  const [active, setActive] = useState(0);
  const film = FILMS[active];

  return (
    <section
      id="scale"
      data-ground="product"
      className="relative overflow-hidden py-28 md:py-36"
    >
      <div className="statbleed grid gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div>
          <Reveal
            grammar="ink"
            className="w-fit text-xs font-medium tracking-wide text-fg-muted"
          >
            See it working
          </Reveal>
          <Reveal grammar="focus" lag={0.06} className="mt-5 md:mt-6">
            <h2 className="text-[clamp(2.25rem,4.2vw,3.5rem)] font-semibold leading-[1.02] tracking-tight text-fg-primary">
              Ask it about your floor.
            </h2>
          </Reveal>
          <Reveal grammar="ghost" lag={0.16} className="mt-6 max-w-prose">
            <p className="text-sm text-fg-secondary md:text-base">
              Two short films on a simulated gym. Each starts with a question
              put to Constantine, and the answer is worked out on the floor
              plan from the cameras the club already has.
            </p>
          </Reveal>

          <Reveal grammar="ink" lag={0.24} className="mt-8">
            <div aria-hidden className="h-px bg-line-hairline" />
          </Reveal>

          <Reveal grammar="ghost" lag={0.28} className="mt-8">
            <div
              role="tablist"
              aria-label="Demo films"
              className="grid gap-2"
            >
              {FILMS.map((f, i) => {
                const selected = i === active;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    id={`${uid}-tab-${f.id}`}
                    aria-selected={selected}
                    aria-controls={`${uid}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                        e.preventDefault();
                        setActive((i + 1) % FILMS.length);
                      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                        e.preventDefault();
                        setActive((i - 1 + FILMS.length) % FILMS.length);
                      }
                    }}
                    className={`flex items-start justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors motion-reduce:transition-none ${
                      selected
                        ? "border-line-card bg-surface-card"
                        : "border-line-hairline hover:border-line-card"
                    }`}
                  >
                    <span className="min-w-0">
                      <span
                        className={`block text-sm font-semibold ${
                          selected ? "text-fg-primary" : "text-fg-secondary"
                        }`}
                      >
                        {f.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-fg-muted">
                        {f.question}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] tracking-wide text-fg-muted">
                      {f.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal grammar="ghost" lag={0.36} className="mt-6 flex items-start gap-2">
            <span
              aria-hidden
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-marker-weak"
            />
            <p className="text-xs text-fg-muted">
              Illustrative demo · simulated gym. The floor, the members and
              every event in these films are rendered, and none of it is
              footage from a real club.
            </p>
          </Reveal>
        </div>

        <Reveal grammar="settle" lag={0.1}>
          <div
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${film.id}`}
          >
            <MediaSlot
              key={film.src}
              film
              src={film.src}
              poster={film.poster}
              label={film.alt}
              register="product"
              className="capture-frame rounded-xl border border-line-card lg:rounded-r-none lg:border-r-0"
            >
              {null}
            </MediaSlot>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
