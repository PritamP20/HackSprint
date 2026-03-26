import { Link } from "react-router-dom";
import { ArrowLeft, FileText, Trophy, Github, Code } from "lucide-react";
import BlockchainBackground from "@/components/BlockchainBackground";

const problems = [
  {
    title: "Problem 1: Blockchain-Based Prediction Market",
    statement:
      "Prediction markets allow users to forecast outcomes of real-world events and earn rewards based on accuracy. Build a decentralized prediction market platform on Shardeum where users can create, participate in, and resolve predictions. The solution should ensure fairness, transparency, and trustless outcome resolution using blockchain.",
    scope: [
      "Create and participate in prediction events",
      "Smart contract-based fund locking and reward distribution",
      "Mechanism for outcome verification",
      "Simple and intuitive user interface",
    ],
  },
  {
    title: "Problem 2: Developer Tooling for Shardeum",
    statement:
      "Building on blockchain platforms can be complex due to limited tooling and inefficient workflows. Develop a developer-focused tool for Shardeum that simplifies dApp development, testing, deployment, or monitoring. The solution should enhance developer productivity and experience within the ecosystem.",
    scope: [
      "Tool for development, testing, or deployment of dApps",
      "Integration with Shardeum network",
      "Features like debugging, monitoring, or automation",
      "Developer-friendly interface or CLI",
    ],
  },
  {
    title: "Problem 3: Multilingual Chatbot Based on Vedic Knowledge (LLM + FastAPI)",
    statement:
      "Build a multilingual chatbot using LLMs and FastAPI, powered by curated data from Vedic India and Sanskrit knowledge. The chatbot should enable conversational interaction and provide accurate responses to queries related to Vedic texts and concepts across multiple languages.",
    scope: [
      "Chat-based interaction system",
      "Question answering using Vedic knowledge base",
      "Multilingual communication support",
      "Backend using LLM + FastAPI",
    ],
    optionalEnhancements: [
      "Language translation features",
      "Context-based recommendations",
      "Sanskrit quotes or references",
    ],
    optionalBlockchainIntegration: [
      "Store or verify knowledge sources on-chain for authenticity",
      "Maintain tamper-proof logs of chatbot responses",
      "Token-based incentives for contributing verified knowledge",
      "Decentralized knowledge repository",
    ],
  },
];

const judging = [
  {
    criteria: "Full Stack Development",
    weightage: "30%",
    focus: "UI/UX, features, scalability",
  },
  {
    criteria: "Blockchain Integration",
    weightage: "30%",
    focus: "Smart contracts, proper usage, innovation",
  },
  {
    criteria: "Innovation & Impact",
    weightage: "40%",
    focus: "Creativity, real-world applicability",
  },
];

const ProblemStatements = () => {
  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden relative">
      <BlockchainBackground />

      <div className="relative" style={{ zIndex: 1 }}>
        <header className="sticky top-0 z-30 border-b border-white/10 bg-dark/95 backdrop-blur-md">
          <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft size={18} />
              <span className="font-squid tracking-wider text-sm">Back to Home</span>
            </Link>
            <div className="text-right">
              <p className="font-orbitron text-base md:text-lg text-squidPink tracking-widest">HackSprint</p>
              <p className="text-[11px] md:text-xs text-white/50 tracking-[0.2em] uppercase">Problem Statements</p>
            </div>
          </div>
        </header>

        <section className="relative pt-20 pb-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center mb-12 reveal active">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-700/40 bg-red-900/15 text-red-300 text-xs tracking-[0.2em] uppercase">
                <FileText size={14} />
                Day 3 Hyperthon Track Brief
              </span>
              <h1 className="mt-6 text-4xl md:text-6xl font-orbitron font-bold tracking-tight leading-tight">
                Problem <span className="text-squidPink">Statements</span>
              </h1>
              <p className="mt-4 text-white/70 font-squid text-sm md:text-base">
                Official challenge prompts and judging rubric for HackSprint participants.
              </p>
            </div>

            <div className="max-w-5xl mx-auto space-y-8">
              {problems.map((problem) => (
                <article
                  key={problem.title}
                  className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm p-5 md:p-7 shadow-[0_0_24px_rgba(224,16,16,0.08)]"
                >
                  <h2 className="font-orbitron text-lg md:text-2xl text-white mb-4 leading-snug">{problem.title}</h2>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-squidPink text-xs md:text-sm uppercase tracking-[0.18em] mb-2">Problem Statement</h3>
                      <p className="text-white/80 text-sm md:text-base leading-relaxed">{problem.statement}</p>
                    </div>

                    <div>
                      <h3 className="text-squidPink text-xs md:text-sm uppercase tracking-[0.18em] mb-2">Key Scope</h3>
                      <ul className="space-y-2">
                        {problem.scope.map((item) => (
                          <li key={item} className="text-white/75 text-sm md:text-base flex gap-2">
                            <span className="text-red-400">●</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {problem.optionalEnhancements && problem.optionalEnhancements.length > 0 && (
                      <div>
                        <h3 className="text-squidPink text-xs md:text-sm uppercase tracking-[0.18em] mb-2">Optional Enhancements</h3>
                        <ul className="space-y-2">
                          {problem.optionalEnhancements.map((item) => (
                            <li key={item} className="text-white/75 text-sm md:text-base flex gap-2">
                              <span className="text-red-400">●</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {problem.optionalBlockchainIntegration && problem.optionalBlockchainIntegration.length > 0 && (
                      <div>
                        <h3 className="text-squidPink text-xs md:text-sm uppercase tracking-[0.18em] mb-2">Optional Blockchain Integration (Shardeum)</h3>
                        <ul className="space-y-2">
                          {problem.optionalBlockchainIntegration.map((item) => (
                            <li key={item} className="text-white/75 text-sm md:text-base flex gap-2">
                              <span className="text-red-400">●</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              ))}

              <section className="rounded-2xl border border-squidPink/40 bg-gradient-to-br from-red-900/20 to-black/40 backdrop-blur-sm p-5 md:p-7 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-squidPink/5 rounded-full blur-3xl" />
                <h2 className="font-orbitron text-lg md:text-2xl text-white mb-4 flex items-center gap-2 relative z-10">
                  <Code size={24} className="text-squidPink" />
                  Starter Kit
                </h2>
                <p className="text-white/80 text-sm md:text-base mb-4 relative z-10">
                  Get started quickly with our official Shardeum starter kit. Fork the repository below to clone the template and begin building your solution.
                </p>
                <a
                  href="https://github.com/PritamP20/Shardeum-kit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-squidPink text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-all duration-300 font-medium tracking-wider text-sm hover:shadow-[0_0_24px_rgba(224,16,16,0.6)] relative z-10"
                >
                  <Github size={18} />
                  Fork on GitHub
                </a>
                <p className="text-white/60 text-xs md:text-sm mt-3 relative z-10">
                  👉 Click "Fork" on the GitHub page to create your own copy of the repository
                </p>
              </section>

              <section className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm p-5 md:p-7">
                <h2 className="font-orbitron text-lg md:text-2xl text-white mb-5 flex items-center gap-2">
                  <Trophy size={22} className="text-squidPink" />
                  Judging Criteria
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/15">
                        <th className="py-3 pr-4 text-xs uppercase tracking-[0.16em] text-white/60">Criteria</th>
                        <th className="py-3 pr-4 text-xs uppercase tracking-[0.16em] text-white/60">Weightage</th>
                        <th className="py-3 text-xs uppercase tracking-[0.16em] text-white/60">Focus</th>
                      </tr>
                    </thead>
                    <tbody>
                      {judging.map((row) => (
                        <tr key={row.criteria} className="border-b border-white/10 last:border-0">
                          <td className="py-3 pr-4 text-white/85 text-sm md:text-base">{row.criteria}</td>
                          <td className="py-3 pr-4 text-red-300 font-semibold text-sm md:text-base">{row.weightage}</td>
                          <td className="py-3 text-white/75 text-sm md:text-base">{row.focus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm p-5 md:p-7 mb-8">
                <h2 className="font-orbitron text-lg md:text-2xl text-white mb-4">Guidelines</h2>
                <ul className="space-y-2">
                  <li className="text-white/80 text-sm md:text-base flex gap-2">
                    <span className="text-red-400">●</span>
                    <span>Projects should demonstrate both technical depth and usability.</span>
                  </li>
                  <li className="text-white/80 text-sm md:text-base flex gap-2">
                    <span className="text-red-400">●</span>
                    <span>Teams are encouraged to build end-to-end working products (MVPs).</span>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProblemStatements;