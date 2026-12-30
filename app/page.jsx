"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { drawTeams, roles } from "../lib/draw.mjs";

const teamNames = ["Gold", "Silver", "Champagne"];

const colors = ["#F08094", "#C5C878", "#E9A3BA"];

const format = (seconds) =>
  String(Math.floor(seconds / 60)).padStart(2, "0") +
  ":" +
  String(seconds % 60).padStart(2, "0");

export default function Home() {
  const [names, setNames] = useState(Array(12).fill(""));
  const [teams, setTeams] = useState(null);
  const [error, setError] = useState("");
  const [duration, setDuration] = useState(10);
  const [seconds, setSeconds] = useState(600);
  const [deadline, setDeadline] = useState(null);

  const results = useRef(null);
  const audioContext = useRef(null);
  const lastAlarm = useRef(null);

  function playAlarm() {
    const ctx = audioContext.current;

    if (!ctx || ctx.state !== "running") return;

    for (let i = 0; i < 3; i++) {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = "square";
      oscillator.frequency.value = 880;

      const start = ctx.currentTime + i * 0.45;

      gain.gain.setValueAtTime(0.45, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.9);

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start(start);
      oscillator.stop(start + 0.9);
    }
  }

  const complete = names.filter((name) => name.trim()).length;

  useEffect(() => {
    if (deadline === null) return;

    function tick() {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));

      setSeconds(remaining);

      if (remaining === 0) {
        if (lastAlarm.current !== deadline) {
          lastAlarm.current = deadline;
          playAlarm();
        }

        setDeadline(null);
      }
    }

    tick();

    const id = setInterval(tick, 200);

    return () => clearInterval(id);
  }, [deadline]);

  function draw(event) {
    event.preventDefault();

    try {
      setTeams(drawTeams(names));
      setError("");

      setTimeout(() => {
        results.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 80);
    } catch (e) {
      setError(e.message);
    }
  }

  function changeDuration(value) {
    setDuration(value);
    setSeconds(value * 60);
    setDeadline(null);
  }

  function toggleTimer() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;

    if (AudioContextClass) {
      if (!audioContext.current) {
        audioContext.current = new AudioContextClass();
      }

      audioContext.current.resume().catch(console.error);
    }
    if (deadline !== null) {
      setSeconds(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
      setDeadline(null);
      return;
    }

    const start = seconds || duration * 60;

    setSeconds(start);
    setDeadline(Date.now() + start * 1000);
  }

  return (
    <main className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
      {/* HEADER */}

      <header className="flex items-center justify-between border-b border-[#B95F7D]/40 py-5">
        <span className="font-black text-xl tracking-tighter text-[#B95F7D]">
          NEW YEAR 2027 ✦
        </span>

        <span className="text-sm text-white/60">31. DEC / 1. JAN</span>
      </header>

      {/* HERO */}

      <section className="relative py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] items-center gap-8">
          <div>
            <h1 className="text-5xl sm:text-7xl xl:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
              THE MIDNIGHT
              <br />
              <span className="text-[#B95F7D]">TOWER CHALLENGE.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-white/70">
              Spaghetti, skumfiduser og teamwork. Hvilket hold bygger det
              højeste tårn?
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold tracking-widest">
              <span className="border border-[#B95F7D] px-4 py-2">
                12 PLAYERS
              </span>

              <span className="border border-[#B95F7D] px-4 py-2">3 TEAMS</span>

              <span className="border border-[#B95F7D] px-4 py-2">
                1 WINNER
              </span>
            </div>
          </div>

          {/* ANIMATIONS */}
          <div className="relative w-fit mx-auto">
            {/* Tower */}
            <motion.img
              src="/tower.png"
              alt="Spaghetti tower"
              className="w-56 sm:w-72 lg:w-96 object-contain"
              animate={{
                y: [0, -15, 0],
                rotate: [-4, 4, -4],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating marshmallow */}
            <motion.img
              src="/marshmallow.png"
              alt=""
              className="absolute top-[15%] -left-4 sm:-left-12 lg:-left-12 xl:-left-24 w-16 sm:w-24 lg:w-28"
              animate={{
                y: [0, -30, 0],
                rotate: [-20, 15, -20],
                x: [0, 10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating marshmallow 2 */}
            <motion.img
              src="/marshmallow.png"
              alt=""
              className="pointer-events-none absolute -top-3 right-1 w-12 sm:w-16 lg:w-20"
              animate={{
                y: [0, -18, 0],
                x: [0, -8, 0],
                rotate: [25, 50, 25],
              }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating marshmallow 3 */}
            <motion.img
              src="/marshmallow.png"
              alt=""
              className="pointer-events-none absolute bottom-[8%] -left-2 sm:-left-8 lg:-left-12 xl:-left-16 w-12 sm:w-16 lg:w-20"
              animate={{
                y: [0, 15, 0],
                x: [0, -8, 0],
                rotate: [-35, -5, -35],
              }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating spaghetti 1 */}
            <motion.img
              src="/spaghetti.png"
              alt=""
              className="absolute top-[30%] -right-4 w-20 sm:w-28 lg:w-32"
              animate={{
                y: [0, -20, 0],
                rotate: [15, 40, 15],
              }}
              transition={{
                duration: 5.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating spaghetti 2 */}
            <motion.img
              src="/spaghetti.png"
              alt=""
              className="absolute -top-8 -left-8 w-16 sm:w-24 lg:w-32"
              animate={{
                y: [0, 12, 0],
                rotate: [-55, -25, -55],
                scaleX: 1.4,
                scaleY: 0.8,
              }}
              transition={{
                duration: 4.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>
      </section>

      {/* PLAYERS AND RULES */}

      <div className="grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* PLAYERS */}

        <form className="bg-[#19281C] p-6 sm:p-8" onSubmit={draw}>
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-3xl font-black uppercase tracking-tighter">
              THE PLAYERS.
            </h2>

            <span className="text-sm text-white/60">{complete}/12</span>
          </div>

          {/* PROGRESS */}

          <div className="mb-6 h-1.5 overflow-hidden bg-white/10">
            <div
              className="h-full bg-[#B95F7D] transition-all"
              style={{
                width: (complete / 12) * 100 + "%",
              }}
            />
          </div>

          {/* INPUTS */}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {names.map((name, i) => (
              <label key={i} className="block min-w-0">
                <span className="mb-2 block text-xs uppercase tracking-wider text-white/60">
                  Deltager {i + 1}
                </span>

                <input
                  value={name}
                  onChange={(e) => {
                    setNames((old) =>
                      old.map((n, j) => (j === i ? e.target.value : n)),
                    );

                    setError("");
                    setTeams(null);
                  }}
                  placeholder="Navn"
                  autoComplete="off"
                  maxLength={40}
                  className="w-full border border-white/20 bg-transparent px-3 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#B95F7D] focus:outline-none"
                />
              </label>
            ))}
          </div>

          {error && (
            <p role="alert" className="mt-4 text-sm text-pink-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 w-full bg-[#B95F7D] px-4 py-4 font-black uppercase tracking-wider text-[#210C13] transition hover:bg-[#D58AA4]"
          >
            {teams ? "SHUFFLE AGAIN" : "SHUFFLE TEAMS"} ✦
          </button>
        </form>

        {/* RULES */}

        <section className="bg-[#700018] p-6 sm:p-8">
          <h2 className="mb-5 text-3xl font-black uppercase tracking-tighter">
            THE RULES.
          </h2>

          <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-white/80">
            <li>Alle hold får samme mængde spaghetti og skumfiduser.</li>

            <li>Byg det højeste fritstående tårn inden tiden udløber.</li>

            <li>Alle deltagere skal holde sig til deres tildelte rolle.</li>

            <li>Når tiden er gået, skal alle slippe tårnet.</li>

            <li>Tårnet skal kunne stå selv i 10 sekunder.</li>
          </ul>

          {/* TIMER */}

          <div className="mt-6 border-t border-[#B95F7D]/50 pt-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-black uppercase tracking-tighter">
                THE COUNTDOWN.
              </h3>

              <select
                aria-label="Spilletid"
                value={duration}
                onChange={(e) => changeDuration(Number(e.target.value))}
                className="border border-white/25 bg-[#3F1521] px-3 py-2 text-sm"
              >
                {[5, 10, 12, 15, 20].map((n) => (
                  <option key={n} value={n}>
                    {n} min.
                  </option>
                ))}
              </select>
            </div>

            <div
              className="my-6 text-center text-7xl font-black tabular-nums tracking-tighter text-[#D58AA4]"
              role="timer"
              aria-label="Resterende tid"
            >
              {format(seconds)}
            </div>

            {seconds === 0 && (
              <p
                role="status"
                className="mb-4 text-center font-bold uppercase text-pink-300"
              >
                TIME'S UP! SLIP TÅRNET.
              </p>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={toggleTimer}
                className="flex-1 bg-[#B95F7D] px-4 py-3 font-black uppercase text-[#210C13] hover:bg-[#D58AA4]"
              >
                {deadline !== null
                  ? "PAUSE"
                  : seconds === duration * 60
                    ? "START"
                    : seconds === 0
                      ? "START AGAIN"
                      : "CONTINUE"}
              </button>

              <button
                type="button"
                onClick={() => changeDuration(duration)}
                className="border border-white/30 px-4 py-3 text-sm font-bold uppercase hover:bg-white/10"
              >
                RESET
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* TEAM RESULTS */}

      {teams && (
        <section ref={results} className="arrive scroll-mt-5 pt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-5xl font-black uppercase tracking-tighter">
              THE TEAMS.
            </h2>

            <span role="status" className="text-sm text-[#D58AA4]">
              Lodtrækningen er klar!
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {teams.map((team, i) => (
              <article key={i} className="overflow-hidden bg-[#19281C]">
                <header
                  className="px-6 py-6"
                  style={{
                    borderTop: "5px solid " + colors[i],
                  }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-white/50">
                    TEAM {i + 1}
                  </p>

                  <h3
                    className="mt-2 text-3xl font-black uppercase tracking-tighter"
                    style={{ color: colors[i] }}
                  >
                    {teamNames[i]}
                  </h3>
                </header>

                <ul className="divide-y divide-white/10 px-6 pb-3">
                  {team.map((member, j) => (
                    <li key={j} className="py-5">
                      <p className="break-words text-xl font-black uppercase">
                        {member.name}
                      </p>

                      <p
                        className="mt-1 text-sm font-bold uppercase"
                        style={{ color: colors[i] }}
                      >
                        {member.title}
                      </p>

                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        {member.rule}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ROLES */}

      <section className="mt-14">
        <h2 className="mb-6 text-4xl font-black uppercase tracking-tighter">
          THE ROLES.
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role, i) => (
            <article
              key={role.title}
              className="border border-[#B95F7D]/40 bg-[#700018] p-6"
            >
              <span className="text-4xl font-black text-[#D58AA4]">
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-4 text-xl font-black uppercase tracking-tighter">
                {role.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {role.rule}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* FOOTER */}

      <footer className="mt-14 border-t border-[#B95F7D]/40 py-6 text-center">
        <p className="text-xl font-black uppercase tracking-tighter text-[#B95F7D]">
          HAPPY NEW YEAR 2027! ✦
        </p>
      </footer>
    </main>
  );
}
