import Link from "next/link";
import { Github, Linkedin, Mail, MapPin, Building2, Twitter } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="mb-16 space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold animate-fade-in text-neutral-900 dark:text-white flex items-center gap-3">
            <div className="relative group">
              <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></div>
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2 py-1 text-xs text-white bg-neutral-900 dark:bg-neutral-800 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                Open to Work
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-neutral-900 dark:border-t-neutral-800"></div>
              </div>
            </div>
            <span className="inline-block hover:text-accent transition-colors cursor-default">
              pranav mehta
            </span>
          </h1>

          <div className="flex gap-4 flex-wrap animate-fade-in">
            <Link
              href="https://github.com/pmehta98"
              target="_blank"
              className="text-neutral-500 dark:text-gray-500 hover:text-accent dark:hover:text-accent transition-colors"
            >
              <Github className="w-5 h-5" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/pm0437g/"
              target="_blank"
              className="text-neutral-500 dark:text-gray-500 hover:text-accent dark:hover:text-accent transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link
              href="https://x.com/Pranav0437"
              target="_blank"
              className="text-neutral-500 dark:text-gray-500 hover:text-accent dark:hover:text-accent transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </Link>
            <Link
              href="mailto:pranavmehta98@gmail.com"
              className="text-neutral-500 dark:text-gray-500 hover:text-accent dark:hover:text-accent transition-colors"
            >
              <Mail className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-neutral-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            vancouver, bc
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            analytics professional/data analyst
          </div>
        </div>

        <p className="leading-relaxed animate-fade-in-up text-neutral-700 dark:text-gray-300">
          I'm a data analyst and AI researcher based in Vancouver, recently graduated with a degree in Business Analytics (MBAN) from UBC Sauder School of Business. I'm a tech enthusiast and high-agency builder at heart who thrives on solving hard problems and getting things done. I love working on projects focused on AI and ML, particularly in areas like AI agents for automation, search and retrieval, ethical AI, data analysis, and finance analytics. When I'm not coding, you'll probably find me running, playing soccer, trekking, gaming, or reading.
        </p>
      </header>

      {/* Work Section */}
      <section className="mb-16 animate-fade-in-up">
        <h2 className="text-2xl font-bold mb-6 flex items-center text-neutral-900 dark:text-white">
          <span className="text-accent mr-2">*</span> work
        </h2>
        <div className="space-y-8">
          <div className="group">
            <Link href="https://www.ubc.ca/" target="_blank">
              <h3 className="text-xl font-semibold mb-1 text-neutral-900 dark:text-white group-hover:text-accent transition-colors duration-200">
                ubc
              </h3>
              <p className="text-sm text-neutral-600 dark:text-gray-400 mb-2">
                ai researcher (aug 2025 - present)
              </p>
              <p className="text-neutral-700 dark:text-gray-300">
                Currently, as part of a team under Professor Gene Moo Lee at the University of British Columbia, I contribute to an IT initiative leveraging advanced AI techniques to streamline and enhance identity deduplication processes.
              </p>
            </Link>
          </div>

          <div className="group">
            <Link href="http://www.vch.ca/" target="_blank">
              <h3 className="text-xl font-semibold mb-1 text-neutral-900 dark:text-white group-hover:text-accent transition-colors duration-200">
                vancouver coastal health
              </h3>
              <p className="text-sm text-neutral-600 dark:text-gray-400 mb-2">
                data analyst (may 2025 - present)
              </p>
              <p className="text-neutral-700 dark:text-gray-300">
                Design and maintain Power BI dashboards for Corporate Finance and FP&A, enabling data-driven decision-making. Automate reporting workflows with VBA, Power Query, Power Automate, and Copilot agents, reducing manual processing time by 30%. Lead cloud migration projects and conduct technical training sessions.
              </p>
            </Link>
          </div>

          <div className="group">
            <Link href="https://viscadia.com/" target="_blank">
              <h3 className="text-xl font-semibold mb-1 text-neutral-900 dark:text-white group-hover:text-accent transition-colors duration-200">
                viscadia
              </h3>
              <p className="text-sm text-neutral-600 dark:text-gray-400 mb-2">
                senior associate (feb 2024 - jul 2024)
              </p>
              <p className="text-neutral-700 dark:text-gray-300">
                Built BI dashboards and forecasting models that improved accuracy by 15% and enhanced cross-functional KPIs by 12%. Partnered with sales, operations, and finance to streamline workflows through advanced analytics. Developed pitch tools that generated $1.2M in client pipeline opportunities.
              </p>
            </Link>
          </div>

          <div className="group">
            <Link href="https://www.zs.com/" target="_blank">
              <h3 className="text-xl font-semibold mb-1 text-neutral-900 dark:text-white group-hover:text-accent transition-colors duration-200">
                zs associates
              </h3>
              <p className="text-sm text-neutral-600 dark:text-gray-400 mb-2">
                business technology associate (jun 2022 - jan 2024)
              </p>
              <p className="text-neutral-700 dark:text-gray-300">
                Built scalable Python/SQL forecasting models with automated validation, reducing manual effort by 40%. Developed BigQuery data quality scripts that cut query response time from 3 days to &lt;1 hour, enabling self-service analytics. Created VBA/Python automation tools for sensitivity analyses and Monte Carlo simulations, accelerating project timelines by 25%. Delivered transformation roadmaps and post-merger optimization strategies totaling €11M in client value.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="mb-16 animate-fade-in-up">
        <h2 className="text-2xl font-bold mb-6 flex items-center text-neutral-900 dark:text-white">
          <span className="text-accent mr-2">*</span> education
        </h2>
        <div className="space-y-3 text-neutral-600 dark:text-gray-300">
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              href="https://www.sauder.ubc.ca/"
              target="_blank"
              className="text-neutral-900 dark:text-white hover:text-accent dark:hover:text-accent transition-colors"
            >
              ubc sauder school of business
            </Link>
            <span className="text-neutral-400 dark:text-gray-500">•</span>
            <span className="text-neutral-600 dark:text-gray-400">aug 2024 - sep 2025</span>
            <span className="text-neutral-400 dark:text-gray-500">•</span>
            <span className="text-neutral-600 dark:text-gray-400">vancouver, bc</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              href="https://www.bits-pilani.ac.in/goa/"
              target="_blank"
              className="text-neutral-900 dark:text-white hover:text-accent dark:hover:text-accent transition-colors"
            >
              bits pilani k k birla goa campus
            </Link>
            <span className="text-neutral-400 dark:text-gray-500">•</span>
            <span className="text-neutral-600 dark:text-gray-400">aug 2017 - may 2022</span>
            <span className="text-neutral-400 dark:text-gray-500">•</span>
            <span className="text-neutral-600 dark:text-gray-400">goa, india</span>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="mb-16 animate-fade-in-up">
        <h2 className="text-2xl font-bold mb-6 flex items-center text-neutral-900 dark:text-white">
          <span className="text-accent mr-2">*</span> projects
        </h2>
        <div className="space-y-8">
          <div className="group">
            <Link href="https://github.com/pmehta98/ML-Projects" target="_blank">
              <h3 className="text-xl font-semibold mb-1 text-neutral-900 dark:text-white group-hover:text-accent transition-colors duration-200">
                ML Projects
              </h3>
              <p className="text-sm text-neutral-600 dark:text-gray-400 mb-2">creator</p>
              <p className="text-neutral-700 dark:text-gray-300">
                A collection of machine learning projects including Airbnb booking prediction, fake news classification, and insurance claim prediction using advanced algorithms and techniques.
              </p>
            </Link>
          </div>

          <div className="group">
            <Link href="https://github.com/pmehta98/Public-Firm-Analysis-NLP-Project" target="_blank">
              <h3 className="text-xl font-semibold mb-1 text-neutral-900 dark:text-white group-hover:text-accent transition-colors duration-200">
                Public Firm Analysis - NLP
              </h3>
              <p className="text-sm text-neutral-600 dark:text-gray-400 mb-2">creator</p>
              <p className="text-neutral-700 dark:text-gray-300">
                A quantitative and NLP-based analysis of public U.S. firms in the Health Services sector, with a focus on Tenet Healthcare Corporation.
              </p>
            </Link>
          </div>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 mt-6 text-accent hover:underline group"
        >
          all projects
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
          >
            <path d="M7 7h10v10"></path>
            <path d="M7 17 17 7"></path>
          </svg>
        </Link>
      </section>

      {/* Skills Section */}
      <section className="mb-16 animate-fade-in-up">
        <h2 className="text-2xl font-bold mb-6 flex items-center text-neutral-900 dark:text-white">
          <span className="text-accent mr-2">*</span> technical skills
        </h2>
        <div className="space-y-4 text-neutral-600 dark:text-gray-300">
          <div>
            <h3 className="text-neutral-900 dark:text-white font-semibold mb-2">Languages</h3>
            <p className="text-neutral-600 dark:text-gray-400">
              Python, SQL, PostgreSQL, R, MQL, CQL, BigQuery
            </p>
          </div>
          <div>
            <h3 className="text-neutral-900 dark:text-white font-semibold mb-2">Libraries</h3>
            <p className="text-neutral-600 dark:text-gray-400">
              Pandas, NumPy, Seaborn, Matplotlib, Gurobi, Scikit-learn
            </p>
          </div>
          <div>
            <h3 className="text-neutral-900 dark:text-white font-semibold mb-2">Tools</h3>
            <p className="text-neutral-600 dark:text-gray-400">
              Excel, Power BI, Tableau, PostgreSQL, MySQL, SQLite, Google Data Studio, Jira, Confluence, AWS, GCP
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-between text-sm text-neutral-500 dark:text-gray-500 animate-fade-in-up">
        <p>© 2025 pranav mehta</p>
      </footer>
    </>
  );
}
