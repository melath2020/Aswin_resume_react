const focus = [
  {
    title: 'Revenue growth',
    text: 'Fast, accessible storefronts and search experiences that help customers find and buy.',
  },
  {
    title: 'Scaling at speed',
    text: 'Reusable component systems on a composable stack, so new markets and features ship quickly.',
  },
  {
    title: 'Lower cost-to-serve',
    text: 'Clear dashboards and flows that cut manual exceptions and keep teams on live data.',
  },
];

export function FocusSection() {
  return (
    <section id='FOCUS' className='py-2'>
      <div className='mx-auto w-full max-w-6xl px-2 '>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
          {focus.map((f, i) => (
            <div
              key={f.title}
              className='rounded border border-white/10 bg-white/5 p-6 transition-transform duration-200 hover:-translate-y-1'>
              
              <h3 className='mb-2 text-xl font-semibold'>{f.title}</h3>
              <p className='m-0 leading-relaxed opacity-80'>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
