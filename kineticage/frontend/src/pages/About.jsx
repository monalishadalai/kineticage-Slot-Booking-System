import { HeartHandshake, Users, Award, Clock } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Seniors supported', value: '2,400+' },
  { icon: Award, label: 'Certified practitioners', value: '35+' },
  { icon: Clock, label: 'Years of care', value: '8' },
];

const About = () => (
  <div>
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-sage-700 bg-sage-100 dark:text-sage-200 dark:bg-sage-800 px-3 py-1.5 rounded-full mb-5">
        <HeartHandshake size={14} /> Our story
      </span>
      <h1 className="font-display text-4xl font-semibold text-sage-900 dark:text-cream mb-5">
        Care that moves at your pace
      </h1>
      <p className="text-lg text-sage-600 dark:text-sage-300 leading-relaxed">
        KineticAge began with a simple observation: booking wellness care shouldn&rsquo;t be harder than the care
        itself. We built a scheduling experience specifically for seniors and their families &mdash; clear time
        slots, no jargon, and a support team that understands the small details that make a big difference.
      </p>
    </section>

    <section className="bg-sage-50 dark:bg-sage-800/40 py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-3 gap-8 text-center">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label}>
            <Icon className="mx-auto text-sage-600 dark:text-sage-300 mb-3" size={28} />
            <p className="text-3xl font-display font-semibold text-sage-900 dark:text-cream">{value}</p>
            <p className="text-sm text-sage-600 dark:text-sage-300 mt-1">{label}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-4">Our approach</h2>
      <p className="text-sage-600 dark:text-sage-300 leading-relaxed mb-4">
        Every practitioner on our platform is trained in senior-specific care, from fall-risk-aware physiotherapy
        techniques to trauma-informed mental wellness conversations. Sessions are scheduled in a rolling 3-day
        window so plans stay current, and every booking can be rescheduled or cancelled without hassle.
      </p>
      <p className="text-sage-600 dark:text-sage-300 leading-relaxed">
        Whether you&rsquo;re booking for yourself or a parent, we designed KineticAge so the hardest part of your
        day is deciding what time works best &mdash; not fighting a confusing booking system.
      </p>
    </section>
  </div>
);

export default About;
