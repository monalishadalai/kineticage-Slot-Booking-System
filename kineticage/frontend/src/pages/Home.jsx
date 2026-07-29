import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  HeartPulse,
  ShieldCheck,
  CalendarCheck,
  ArrowRight,
  Footprints,
  Users,
  Stethoscope,
} from 'lucide-react';
import { fetchServices } from '../services/serviceService';
import ServiceCard from '../components/ServiceCard';
import Spinner from '../components/Spinner';

const features = [
  {
    icon: Footprints,
    title: 'Paced for the person, not the clock',
    text: 'Sessions run at a pace set by you or your parent — nothing here is timed for efficiency. Practitioners build in the pauses that matter.',
  },
  {
    icon: CalendarCheck,
    title: 'A booking window you can actually plan around',
    text: 'We only ever show the next three days of openings, so the calendar in front of you is one you can trust — no slot goes stale.',
  },
  {
    icon: ShieldCheck,
    title: 'One slot, one booking — always',
    text: 'Every reservation is locked in a single database transaction. Two people can never be handed the same 10 a.m. appointment.',
  },
  {
    icon: Stethoscope,
    title: 'Practitioners trained for older bodies',
    text: 'Fall-risk-aware physiotherapy, chair-adapted yoga, trauma-informed counseling — care built around aging, not adapted from it.',
  },
];

const Home = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices()
      .then((data) => setServices(data.services.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-sage-200/60 dark:border-sage-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
          <div>
            <p className="font-mono-label text-[11px] font-medium uppercase text-brass-600 dark:text-brass-300 mb-5">
              Wellness &amp; mobility care, booked in minutes
            </p>
            <h1 className="font-display text-[2.6rem] sm:text-5xl md:text-[3.4rem] leading-[1.08] text-sage-900 dark:text-cream font-semibold mb-6 tracking-tight">
              Move with confidence,
              <br />
              at your own pace.
            </h1>
            <p className="text-lg text-sage-700 dark:text-sage-300 mb-9 leading-relaxed max-w-lg">
              KineticAge connects seniors with physiotherapy, yoga, mobility, and wellness
              professionals who specialize in later life &mdash; scheduled honestly, delivered
              with patience.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-sage-800 hover:bg-sage-900 dark:bg-brass-400 dark:hover:bg-brass-300 dark:text-sage-900 text-white font-medium px-7 py-3.5 rounded-full transition-colors"
              >
                Explore Services <ArrowRight size={17} />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 text-sage-800 dark:text-sage-100 font-medium px-1 py-3.5 border-b-2 border-brass-400 hover:border-sage-800 dark:hover:border-cream transition-colors"
              >
                Create a free account
              </Link>
            </div>
          </div>

          {/* Signature element: a calm, steady gait-rhythm line — the visual
              thesis of the brand. Unlike a clinical, spiky EKG line, this wave
              is slow and even: the physical signature of a confident, steady walk. */}
          <div className="relative">
            <div className="rounded-[28px] bg-sage-900 dark:bg-sage-800 px-7 pt-9 pb-7 shadow-xl">
              <p className="font-mono-label text-[10px] text-sage-400 dark:text-sage-400 mb-1">
                AVERAGE SESSION PACE
              </p>
              <p className="font-display text-2xl text-cream mb-6">Steady. Unhurried. Yours.</p>

              <svg viewBox="0 0 400 140" className="w-full h-auto" aria-hidden="true">
                <line x1="0" y1="70" x2="400" y2="70" stroke="#3b5731" strokeWidth="1" strokeDasharray="2 6" />
                <path
                  d="M0,70 C 30,70 40,30 70,30 C 100,30 110,100 140,100 C 170,100 180,45 210,45 C 240,45 250,90 280,90 C 310,90 320,55 350,55 C 370,55 385,70 400,70"
                  fill="none"
                  stroke="#d3a95a"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {[
                  [70, 30],
                  [140, 100],
                  [210, 45],
                  [280, 90],
                  [350, 55],
                ].map(([cx, cy]) => (
                  <circle key={cx} cx={cx} cy={cy} r="4.5" fill="#efe9da" />
                ))}
              </svg>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-sage-700">
                <div>
                  <p className="font-display text-xl text-cream">3-day</p>
                  <p className="font-mono-label text-[10px] text-sage-400">booking window</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-xl text-cream">45&ndash;60m</p>
                  <p className="font-mono-label text-[10px] text-sage-400">typical session</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES — editorial list, not equal-weight icon cards ============ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-[0.85fr_1.15fr] gap-12">
        <div className="md:sticky md:top-28 self-start">
          <p className="font-mono-label text-[11px] uppercase text-brass-600 dark:text-brass-300 mb-3">
            Why families choose us
          </p>
          <h2 className="font-display text-3xl text-sage-900 dark:text-cream font-semibold leading-tight mb-4">
            Care that treats
            <br />
            age as expertise,
            <br />
            not an inconvenience.
          </h2>
          <p className="text-sage-600 dark:text-sage-300 leading-relaxed max-w-sm">
            Every detail of KineticAge, from how slots are scheduled to how sessions are run,
            is designed around one idea: nothing about growing older should feel rushed.
          </p>
        </div>

        <div className="divide-y divide-sage-200 dark:divide-sage-700">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-5 py-6 first:pt-0">
              <span className="flex-shrink-0 grid place-items-center w-11 h-11 rounded-full bg-sage-100 dark:bg-sage-800 text-sage-700 dark:text-sage-200">
                <Icon size={19} />
              </span>
              <div>
                <h3 className="font-display text-lg text-sage-900 dark:text-cream font-semibold mb-1.5">
                  {title}
                </h3>
                <p className="text-sm text-sage-600 dark:text-sage-300 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ PULL QUOTE ============ */}
      <section className="bg-sage-900 dark:bg-black py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-display text-6xl text-brass-400 leading-none">&ldquo;</span>
          <p className="font-display text-2xl sm:text-3xl text-cream leading-snug -mt-4 mb-6">
            My mother stopped dreading her physiotherapy appointments the day she could pick a
            slot herself &mdash; and actually see it was still open.
          </p>
          <p className="font-mono-label text-[11px] text-sage-400 uppercase">
            A daughter, booking care for her mother
          </p>
        </div>
      </section>

      {/* ============ FEATURED SERVICES ============ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <p className="font-mono-label text-[11px] uppercase text-brass-600 dark:text-brass-300 mb-2">
              Where to start
            </p>
            <h2 className="font-display text-3xl font-semibold text-sage-900 dark:text-cream">Popular Services</h2>
          </div>
          <Link to="/services" className="hidden sm:inline-flex items-center gap-1 text-sage-700 dark:text-sage-200 font-medium hover:underline">
            View all services <ArrowRight size={16} />
          </Link>
        </div>
        {loading ? (
          <Spinner full />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <ServiceCard key={s._id} service={s} />
            ))}
          </div>
        )}
      </section>

      {/* ============ CLOSING CTA ============ */}
      <section className="bg-sage-100 dark:bg-sage-800/50 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="mx-auto text-sage-600 dark:text-sage-300 mb-5" size={30} />
          <h2 className="font-display text-3xl font-semibold text-sage-900 dark:text-cream mb-4">
            Booking care for yourself, or someone you love?
          </h2>
          <p className="text-sage-600 dark:text-sage-300 mb-8 max-w-xl mx-auto leading-relaxed">
            Either way, it starts with one free account and a calendar that only ever shows what&rsquo;s
            really available.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-sage-800 hover:bg-sage-900 dark:bg-brass-400 dark:hover:bg-brass-300 dark:text-sage-900 text-white font-medium px-7 py-3.5 rounded-full transition-colors"
          >
            <HeartPulse size={17} /> Get started for free
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
