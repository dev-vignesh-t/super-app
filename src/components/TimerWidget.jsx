import { useEffect, useRef, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");

const TimerWidget = () => {
  const [hms, setHms] = useState({ hours: 0, minutes: 5, seconds: 0 });
  const [remaining, setRemaining] = useState(0); // seconds left
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  const totalInput = hms.hours * 3600 + hms.minutes * 60 + hms.seconds;

  useEffect(() => {
    if (!running) return;

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          alert("Time's up!"); // simple end-of-countdown alert
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current); // avoid memory leaks
  }, [running]);

  const start = () => {
    if (remaining === 0) setRemaining(totalInput);
    setRunning(true);
  };
  const pause = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setRemaining(0);
  };

  const adjust = (key, delta, max) => {
    setHms((prev) => ({ ...prev, [key]: Math.min(max, Math.max(0, prev[key] + delta)) }));
  };

  const display = remaining > 0 || running ? remaining : totalInput;
  const h = Math.floor(display / 3600);
  const m = Math.floor((display % 3600) / 60);
  const s = display % 60;

  const pct = totalInput > 0 ? (display / totalInput) * 100 : 0;

  return (
    <div className="rounded-xl bg-slate-800 p-5 text-white">
      <div className="flex items-center gap-6">
        <div
          className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(#fb7185 ${pct}%, #334155 ${pct}%)`,
          }}
        >
          <div className="flex h-[88%] w-[88%] items-center justify-center rounded-full bg-slate-800 text-sm font-bold">
            {pad(h)}:{pad(m)}:{pad(s)}
          </div>
        </div>

        <div className="flex-1">
          <div className="mb-3 grid grid-cols-3 gap-2 text-center text-xs">
            {[
              ["Hours", "hours", 23],
              ["Minutes", "minutes", 59],
              ["Seconds", "seconds", 59],
            ].map(([label, key, max]) => (
              <div key={key}>
                <p className="text-slate-400">{label}</p>
                <div className="flex flex-col items-center">
                  <button onClick={() => adjust(key, 1, max)} disabled={running} className="text-slate-400 disabled:opacity-30">▲</button>
                  <span className="font-bold">{pad(hms[key])}</span>
                  <button onClick={() => adjust(key, -1, max)} disabled={running} className="text-slate-400 disabled:opacity-30">▼</button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={running ? pause : start}
              className="flex-1 rounded-full bg-rose-400 py-2 text-sm font-semibold text-black hover:bg-rose-300"
            >
              {running ? "Pause" : "Start"}
            </button>
            <button
              onClick={reset}
              className="rounded-full bg-slate-700 px-4 py-2 text-sm font-semibold hover:bg-slate-600"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimerWidget;
