import GridDemo from "./GridDemo";

const points = [
  {
    title: "Grid, not a floor plan",
    body: "The local core uses a 4×4 grid over the camera frame. A person is placed by the bottom-center of the detection box.",
  },
  {
    title: "Timers before a state change",
    body: "A cell waits 15 seconds after someone arrives before it turns on, and 15 seconds after the cell is empty before it turns off.",
  },
  {
    title: "Console signal only",
    body: "The pipeline prints ON, pending, and OFF changes. It does not switch lights, fans, or other hardware.",
  },
];

export default function DemoSection() {
  return (
    <section id="demo" className="scroll-mt-20 border-b border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-start">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            How a zone changes state
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-400">
            This grid is a simulation for the website. It uses the same four
            states as the local vision core, with shorter delays so the change is
            visible here.
          </p>
          <ul className="mt-8 space-y-5">
            {points.map((point) => (
              <li key={point.title}>
                <h3 className="text-sm font-medium text-zinc-100">{point.title}</h3>
                <p className="mt-1 text-sm leading-6 text-zinc-400">{point.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#111113] p-4 sm:p-5">
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h3 className="text-sm font-medium text-zinc-100">Zone simulation</h3>
            <p className="text-xs text-zinc-400">Not a live camera</p>
          </div>
          <GridDemo />
        </div>
      </div>
    </section>
  );
}
