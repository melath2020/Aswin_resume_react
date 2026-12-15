import {
  BrainCircuit,
  UserRoundCheck,
  Code2,
  Bug,
  RefreshCw,
  ShieldCheck,
  Lightbulb,
  GitPullRequest,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const aiCapabilities = [
  {
    icon: Code2,
    title: 'AI-Assisted Coding',
    description:
      'Generating code suggestions, reusable components and accelerating repetitive development tasks.',
  },
  {
    icon: Bug,
    title: 'Debugging & Problem Solving',
    description:
      'Investigating errors, exploring possible solutions and identifying potential improvements.',
  },
  {
    icon: RefreshCw,
    title: 'Refactoring & Optimization',
    description:
      'Exploring cleaner implementations and improving code readability and maintainability.',
  },
];

const humanResponsibilities = [
  {
    icon: Lightbulb,
    title: 'Critical Thinking',
    description:
      'Understanding requirements, evaluating suggestions and making informed technical decisions.',
  },
  {
    icon: ShieldCheck,
    title: 'Testing & Validation',
    description:
      'Reviewing generated code, testing functionality and ensuring quality, security and reliability.',
  },
  {
    icon: GitPullRequest,
    title: 'Ownership & Approval',
    description:
      'Taking responsibility for implementations and approving every final change.',
  },
];

export function AIDevelopmentSection() {
  return (
    <section id='ai-development' className='py-16 md:py-20'>
      <div className='container mx-auto px-4'>
        {/* Section Heading */}
        <div className='mx-auto mb-12 max-w-3xl text-center'>
          <h1 className='sub-title'>
            My Development Philosophy
            <div className='line'>
              <div className='color' />
            </div>
          </h1>

          <p className=' mt-3  text-sm leading-7 text-gray-500 md:text-base'>
            The future belongs to engineers who understand technology, not just
            those who use AI.
          </p>
        </div>

        {/* Main Content */}
        <div className='grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]'>
          {/* AI Card */}
          <div className='rounded border border-blue-100 bg-white p-6 shadow-sm transition-shadow-sm hover:shadow-sm md:p-8'>
            <div className='mb-6 flex size-14 items-center justify-center rounded bg-blue-50 text-blue-600'>
              <BrainCircuit size={30} />
            </div>

            <h3 className='text-xl font-bold text-gray-900'>
              AI as a Development Partner
            </h3>

            <p className='mt-3 text-sm leading-6 text-gray-500'>
              AI helps me work smarter, explore possibilities and reduce
              repetitive development effort.
            </p>

            <div className='mt-8 space-y-7'>
              {aiCapabilities.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className='flex gap-4'>
                    <div className='flex size-10 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600'>
                      <Icon size={20} />
                    </div>

                    <div>
                      <h4 className='text-sm font-semibold text-gray-800'>
                        {item.title}
                      </h4>
                      <p className='mt-1 text-sm leading-6 text-gray-500'>
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Connection */}
          <div className='flex items-center justify-center'>
            <div className='flex flex-col items-center gap-3'>
              <div className='flex size-12 items-center justify-center rounded-full border border-gray-200 bg-white text-blue-600 shadow-sm'>
                <ArrowRight size={22} className='hidden lg:block' />
                <ArrowRight size={22} className='rotate-90 lg:hidden' />
              </div>

              <span className='text-center text-[10px] font-bold uppercase tracking-widest text-gray-400'>
                Human
                <br />
                Oversight
              </span>
            </div>
          </div>

          {/* Human Card */}
          <div className='rounded border border-emerald-100 bg-white p-6 shadow-sm transition-shadow-sm hover:shadow-sm md:p-8'>
            <div className='mb-6 flex size-14 items-center justify-center rounded bg-emerald-50 text-emerald-600'>
              <UserRoundCheck size={30} />
            </div>

            <h3 className='text-xl font-bold text-gray-900'>
              Human in the Loop
            </h3>

            <p className='mt-1 text-sm leading-6 text-gray-500'>
              AI can assist with implementation, but I remain responsible for
              decisions, validation and final outcomes.
            </p>

            <div className='mt-8 space-y-7'>
              {humanResponsibilities.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className='flex gap-4'>
                    <div className='flex size-10 shrink-0 items-center justify-center rounded bg-emerald-50 text-emerald-600'>
                      <Icon size={20} />
                    </div>

                    <div>
                      <h4 className='text-sm font-semibold text-gray-800'>
                        {item.title}
                      </h4>
                      <p className='mt-1 text-sm leading-6 text-gray-500'>
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className='mt-8 rounded border border-gray-100 bg-gray-50 px-6 py-8 text-center'>
          <div className='flex items-center justify-center gap-2'>
            <h4 className='text-lg font-bold text-gray-900'>
              Technology Empowers. Human Intelligence Leads.
            </h4>
          </div>

          <p className='mt-3 text-sm text-gray-500'>
            Building better software through the right balance of AI
            capabilities and engineering judgment.
          </p>
        </div>
      </div>
    </section>
  );
}
