import Link from "next/link";

export default function Projects() {
  const projects = [
    {
      title: "ML Projects",
      role: "creator",
      period: "jan 2025 - feb 2025",
      description: "Comprehensive machine learning project portfolio featuring predictive modeling and classification tasks. Implemented Airbnb booking prediction using ensemble methods, fake news detection with NLP techniques, and insurance claim prediction leveraging gradient boosting algorithms. Demonstrates end-to-end ML workflows including data preprocessing, feature engineering, model selection, and performance optimization.",
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Jupyter Notebook"],
      href: "https://github.com/pmehta98/ML-Projects"
    },
    {
      title: "Public Firm Analysis - NLP",
      role: "creator",
      period: "aug 2025 - sep 2025",
      description: "Quantitative and NLP-driven analysis of publicly traded U.S. healthcare firms with focus on Tenet Healthcare Corporation. Applied natural language processing to SEC filings and financial reports to extract sentiment, key business indicators, and competitive positioning insights. Integrated financial metrics with text analytics to provide comprehensive firm evaluation framework.",
      technologies: ["Python", "NLP", "NLTK", "SpaCy", "Financial Analysis", "Jupyter Notebook"],
      href: "https://github.com/pmehta98/Public-Firm-Analysis-NLP-Project"
    },
    {
      title: "Optimization Projects",
      role: "creator",
      period: "aug 2024 - dec 2024",
      description: "Collection of optimization algorithms and techniques applied to real-world business problems. Implemented linear programming, integer programming, and constraint satisfaction solutions using Gurobi and custom algorithms. Projects include supply chain optimization, resource allocation, and scheduling problems with focus on computational efficiency and scalability.",
      technologies: ["Python", "Gurobi", "Linear Programming", "Operations Research", "Jupyter Notebook"],
      href: "https://github.com/pmehta98/Optimization-Projects"
    },
    {
      title: "Decision Optimization Projects",
      role: "creator",
      period: "nov 2024 - dec 2024",
      description: "Advanced decision-making frameworks using decision trees, Markov Decision Processes (MDPs), and scenario analysis. Implemented dynamic programming solutions for sequential decision problems and developed probabilistic models for uncertainty quantification. Applications include inventory management, capacity planning, and strategic business decision optimization.",
      technologies: ["R", "Python", "Decision Trees", "MDPs", "Probabilistic Modeling"],
      href: "https://github.com/pmehta98/Decision-Optimization-Projects"
    },
    {
      title: "BAIT507 - CCI Analysis",
      role: "creator",
      period: "nov 2024",
      description: "Data-driven analysis of Consumer Carbon Incentives programs with focus on environmental sustainability and behavioral economics. Utilized SQL for large-scale data extraction and transformation, applied statistical methods to evaluate program effectiveness, and explored ethical considerations in climate policy. Project aligns with UN Sustainable Development Goals on climate action and sustainable cities.",
      technologies: ["SQL", "PostgreSQL", "Data Ethics", "Statistical Analysis", "Sustainability Metrics"],
      href: "https://github.com/pmehta98/BAIT507-CCI-Analysis"
    },
    {
      title: "Finance Projects",
      role: "creator",
      period: "apr 2020 - jun 2020",
      description: "Comprehensive financial and economic analysis projects spanning derivatives pricing, market timing strategies, and comparative macroeconomic studies. Implemented Black-Scholes option pricing models, analyzed mutual fund performance through market timing indicators, and conducted cross-country economic comparisons using regression analysis and time series forecasting methods.",
      technologies: ["Python", "Financial Modeling", "Time Series Analysis", "Econometrics", "R"],
      href: "https://github.com/pmehta98/Finance-Projects"
    }
  ];

  return (
    <main className="animate-fade-in-up">
      <h1 className="text-4xl font-bold mb-8 text-neutral-900 dark:text-white">
        <span className="text-accent mr-2">*</span>
        <span>projects</span>
      </h1>

      <p className="text-neutral-600 dark:text-gray-400 mb-12 leading-relaxed">
        here are some of the projects i've worked on.
      </p>

      <div className="space-y-12">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group border border-neutral-200 dark:border-neutral-800 p-6 transition-colors hover:border-accent/50 dark:hover:border-accent/50"
          >
            <Link href={project.href} target="_blank" className="block">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white group-hover:text-accent transition-colors">
                  {project.title}
                </h2>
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
                  className="w-5 h-5 text-neutral-400 dark:text-gray-400 group-hover:text-accent transition-colors flex-shrink-0"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </div>
            </Link>

            <p className="text-sm text-neutral-600 dark:text-gray-400 mb-4">
              {project.role} ({project.period})
            </p>

            <p className="text-neutral-700 dark:text-gray-300 mb-4 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 text-xs text-neutral-600 dark:text-gray-300 bg-neutral-100 dark:bg-neutral-800/50 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Back to home link */}
      <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-accent hover:underline group"
        >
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
            className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          back to home
        </Link>
      </div>
    </main>
  );
}
