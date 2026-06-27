'use client';

import { useEffect, useRef, useState } from 'react';

const message = `heii...

soal yang tadi siang,
yang kita bahas tentang trust issue itu...

jujur, aku jadi agak kepikiran.

bukan karena aku ngerasa salah atau gimana,
tapi lebih ke...
aku pengen banget kamu ngerasa aman waktu sama aku.

dan makasih ya...
kamu udah jujur ke aku soal itu.

aku tau itu nggak gampang,
dan aku bener-bener hargain itu.

aku juga ngerti kok,
kadang hati tuh nggak selalu bisa langsung ngikutin apa yang kita mau.

jadi aku nggak akan maksa kamu buat percaya 100% sekarang.

aku cuma bakal tetap di sini...
dengan cara yang sama,
tanpa berubah.

pelan-pelan aja ya...

biar nanti waktu yang buktiin ke kamu,
kalau aku beneran nggak ke mana-mana.`;

const typingAudioUrl = 'data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
const defaultMusicUrl = '/Lord%20Huron%20-%20The%20Night%20We%20Met.mp3';

export default function HomePage() {
  const [visibleText, setVisibleText] = useState('');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showClosing, setShowClosing] = useState(false);
  const [muted, setMuted] = useState(true);
  const [musicOn, setMusicOn] = useState(true);
  const [musicSource, setMusicSource] = useState(defaultMusicUrl);
  const [cursorOn, setCursorOn] = useState(true);
  const musicRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorOn((current) => !current);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let audio: HTMLAudioElement | null = null;

    if (started && !finished) {
      const chars = message.split('');
      const targetCount = chars.length;
      let index = 0;
      const speed = 40;

      if (!muted) {
        audio = new Audio(typingAudioUrl);
        audio.loop = true;
        audio.volume = 0.12;
  }

      const timeout = setTimeout(function tick() {
        setVisibleText((prev) => prev + chars[index]);
        if (!muted && audio && audio.paused) {
          audio.play().catch(() => null);
        }
        index += 1;
        if (index < targetCount) {
          setTimeout(tick, speed + (index % 8 === 0 ? 25 : 0));
        } else {
          setFinished(true);
          if (audio) {
            audio.pause();
            audio.currentTime = 0;
          }
        }
      }, speed);

      return () => {
        clearTimeout(timeout);
        if (audio) {
          audio.pause();
          audio.currentTime = 0;
        }
      };
    }
  }, [started, finished, muted]);

  useEffect(() => {
    if (!musicRef.current) {
      musicRef.current = new Audio(musicSource);
    } else {
      musicRef.current.src = musicSource;
    }

    musicRef.current.loop = true;
    musicRef.current.volume = 0.16;

    return () => {
      // keep audio ref alive for page lifecycle
    };
  }, [musicSource]);

  useEffect(() => {
    if (musicRef.current) {
      if (musicOn && started) {
        musicRef.current.play().catch(() => null);
      } else {
        musicRef.current.pause();
      }
    }
  }, [musicOn, started]);

  const handleClick = () => {
    if (!started) {
      setStarted(true);
      return;
    }
    if (finished && !showClosing) {
      setShowClosing(true);
    }
  };

  return (
    <main className="min-h-screen bg-hero-gradient text-slate-100">
      <div className="relative isolate overflow-hidden px-4 py-6 sm:px-6 md:px-10 lg:px-16">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          {[...Array(40)].map((_, index) => (
            <div
              key={index}
              className="absolute rounded-full bg-white/10 blur-xl"
              style={{
                width: `${Math.random() * 5 + 3}rem`,
                height: `${Math.random() * 5 + 3}rem`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `floatStars ${24 + Math.random() * 16}s linear infinite`,
                opacity: 0.12,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto flex w-full min-h-[64vh] max-w-2xl flex-col justify-center gap-7 rounded-3xl border border-white/10 bg-black/40 p-5 shadow-soft backdrop-blur-xl sm:p-8 md:p-10">
          <section className="space-y-6">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">untuk kamu</p>
              <h1 className="max-w-full text-3xl font-semibold leading-snug text-slate-100 sm:text-4xl">
                sebuah ruang kecil untuk hati yang ingin dijaga.
              </h1>
            </div>

            <div
              role="button"
              tabIndex={0}
              onClick={handleClick}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  handleClick();
                }
              }}
              className="cursor-pointer rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-xl transition duration-500 hover:border-slate-200/20 hover:bg-slate-900/80 sm:p-6"
            >
              <div className="min-h-[320px] text-base leading-7 text-slate-100 sm:text-[1.1rem] sm:leading-8">
                <pre className="whitespace-pre-wrap break-normal font-serif text-slate-100/95">
                  {visibleText}
                  {started && !finished ? (
                    <span className="inline-block animate-pulse text-slate-100">{cursorOn ? '|' : ' '}</span>
                  ) : null}
                  {!started ? <span className="text-slate-500/80">klik untuk memulai cerita...</span> : null}
                </pre>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {finished ? (
                <button
                  type="button"
                  onClick={handleClick}
                  className="w-full rounded-full border border-slate-500/40 bg-white/5 px-4 py-3 text-sm text-slate-100 transition hover:border-white/20 hover:bg-white/10 sm:w-auto"
                >
                  {showClosing ? '...' : 'lanjut'}
                </button>
              ) : (
                <div className="text-sm text-slate-400">sentuh ruang untuk terus jadi pelan.</div>
              )}
            </div>

            {showClosing ? (
              <div className="animate-fadeIn rounded-3xl border border-white/10 bg-white/5 p-5 text-center text-lg text-slate-100/90 shadow-soft">
                i'm here.
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </main>
  );
}
