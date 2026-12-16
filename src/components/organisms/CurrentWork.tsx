
import Image from "next/image";
import logoSrc from "../../../public/assets/logos/ayata-logo.png";

type CurrentWorkData = {
  company: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

const CURRENT_WORK: CurrentWorkData = {
  company: "AyataCommerce",
  role: "Software Engineer (React.js) · Kochi · Since April 2024",
  summary:
    "Building frontend experiences for composable and headless commerce solutions.",
  highlights: [
    "Building internal product dashboards that turn operational data into clear, real-time views.",
    "Integrating REST APIs and backend services into React and Next.js applications, including data fetching, caching, and error handling.",
    "Working with AI-powered features and workflows to improve development productivity and user experience.",
    "Developing responsive, reusable UI with React, Next.js, and TypeScript for composable commerce platforms.",
  ],
  stack: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "Bootstrap",
    "Material UI",
    "Redux.js",
    "Chart.js",
    "REST APIs",
    "Postman",
    "commercetools",
    "Contentstack",
    "Amplience",
    "Coveo",
    "E-Commerce",
    "Git",
    "GitHub",
    "GitLab",
    "Bitbucket",
    "Jira",
    "AI",
    "Product Development",
    "Front-End Development",
    "Agile Methodologies",
  ],
};

export default function CurrentWork() {
  const { company, role, summary, highlights, stack } = CURRENT_WORK;

  return (
    <section id="currently" className="mx-auto px-[5%] py-20">
      <h2 className="sub-title mb-5">
        Currently Working At
        <div className="line">
          <div className="color" />
        </div>
      </h2>

      <article className="grid grid-cols-1 gap-6 rounded-sm border border-orange-100 bg-gradient-to-br from-white from-60% to-orange-50 p-8 transition duration-300  sm:grid-cols-[auto_1fr]">
        {/* Company Logo */}
        <div className="grid size-16 place-items-center rounded-sm bg-white p-2 shadow-sm">
  <Image
    src={logoSrc}
    alt={`${company} logo`}
    className="h-full w-full object-contain"
  />
</div>

        <div>
          <span className="mb-3.5 inline-flex items-center gap-2 rounded-sm bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
            <span className="size-2 animate-pulse rounded-full bg-orange-500" />
            Present
          </span>

          <h3 className="mb-1 text-[1.4rem] font-semibold">{company}</h3>
          <p className="mb-3.5 text-gray-500">{role}</p>
          <p>{summary}</p>

          <ul className="my-4 grid list-disc gap-1.5 pl-[18px] marker:text-orange-500">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {stack.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-orange-200 bg-white px-3 py-1 text-xs text-orange-800"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
