// import { experience } from '@/data/experience';

// export function ExperienceSection() {
//   return (
//     <section className="experience-section" id="EXPERIENCE">
//       <div className="container">
//         <h1 className="sub-title">Experiences</h1>
//         <div className="line">
//           <div className="color" />
//         </div>
//         <div className="experience-card mt-3 my-3">
//           <div className="row">
//             {experience.map((item) => (
//               <div key={item.id} className="col-md-3 col-sm-12 pt-3">
//                 <div className={`card ${item.accentClass} card-exp`}>
//                   <img className="card-img-top" src={item.logo} alt={item.company} />
//                   <div className="card-body">
//                     <h2>{item.company}</h2>
//                     <p>{item.role}</p>
//                     <p className="card-text">{item.period}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
// import { experience } from '@/data/experience';

// export function ExperienceSection() {
//   return (
//     <section className="experience-section" id="EXPERIENCE">
//       <div className="container mx-auto mt-3 mb-5">
//         <h1 className="sub-title text-center">Experiences</h1>

//         <div className="line">
//           <div className="color" />
//         </div>

//         <p className="mx-auto mb-8 mt-3 max-w-2xl text-center text-[15px] leading-relaxed text-stone-600">
//           My professional journey, highlighting the roles, teams, and experiences
//           that have shaped my growth as a developer.
//         </p>

//      <ul className="mx-auto grid w-fit list-none grid-cols-1 justify-items-center gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
//           {experience.map((item) => {
//             const current = /present/i.test(item.period);

//             return (
//               <li key={item.id} className="w-full">
//                 <article className="group flex h-full flex-col overflow-hidden rounded border border-stone-200 bg-white shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-orange-300 hover:shadow-md motion-reduce:transition-none">
//                   <span
//                     aria-hidden="true"
//                     className={`h-1 w-full transition-colors duration-200 motion-reduce:transition-none ${
//                       current
//                         ? 'bg-orange-600'
//                         : 'bg-stone-200 group-hover:bg-orange-400'
//                     }`}
//                   />

//                   <div className="flex h-30 items-center justify-center border-b border-stone-100 px-6">
//                     <img
//                       src={item.logo}
//                       alt={`${item.company} logo`}
//                       className="max-h-20 w-full object-contain"
//                     />
//                   </div>

//                   <div className="flex flex-1 flex-col items-center p-5 text-center">
//                     <h2 className="m-0 text-base font-semibold leading-snug text-stone-900">
//                       {item.company}
//                     </h2>

//                     <p className="m-0 mt-1 text-sm leading-snug text-stone-600">
//                       {item.role}
//                     </p>

//                     {current && (
//                       <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-medium text-orange-700">
//                         <span
//                           className="h-1.5 w-1.5 rounded-full bg-orange-600"
//                           aria-hidden="true"
//                         />
//                         Currently working here
//                       </span>
//                     )}
//                   </div>
//                 </article>
//               </li>
//             );
//           })}
//         </ul>
//       </div>
//     </section>
//   );
// }

import { experience } from '@/data/experience';

export function ExperienceSection() {
  return (
    <section className="experience-section" id="EXPERIENCE">
      <div className="container mx-auto mt-3 mb-5">
        <h1 className="sub-title text-center">Experiences</h1>

        <div className="line">
          <div className="color" />
        </div>

        <p className="mx-auto mb-8 mt-3 max-w-2xl text-center text-[15px] leading-relaxed text-stone-600">
          My professional journey, highlighting the roles, teams, and experiences
          that have shaped my growth as a developer.
        </p>

        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {experience.map((item) => {
            const current = /present/i.test(item.period);

            return (
              <li key={item.id}>
                <article
                  className={`flex h-full flex-col rounded border bg-white transition-colors duration-150 motion-reduce:transition-none ${
                    current
                      ? 'border-orange-500'
                      : 'border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <div className="flex h-32 items-center justify-center border-b border-stone-200 px-10">
                    <img
                      src={item.logo}
                      alt={`${item.company} logo`}
                      className="max-h-20 w-full object-contain"
                    />
                  </div>

                  <div className="flex flex-1 flex-col items-center p-5 text-center">
                    <h2 className="m-0 text-base font-semibold leading-snug text-stone-900">
                      {item.company}
                    </h2>
                    <p className="m-0 mt-1 text-sm leading-snug text-stone-600">
                      {item.role}
                    </p>

                    {current && (
                      <span className="mt-3 rounded border border-orange-200 bg-orange-50 px-2 py-0.5 text-xs font-medium text-orange-700">
                        Current
                      </span>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}