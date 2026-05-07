"use client";

import { useMemo, useState } from "react";

const dimensions = [
  {
    id: "data",
    title: "Data Quality and Infrastructure",
    short: "Data Quality",
    weight: 1.25,
    questions: [
      "How consistent is supplier, inventory and logistics master data?",
      "Are key supply chain datasets connected across systems?",
      "How often is operational data refreshed?",
      "Do teams trust the accuracy of the data they use?",
    ],
  },
  {
    id: "process",
    title: "Process Digitisation",
    short: "Process",
    weight: 1.1,
    questions: [
      "Are procurement, inventory and logistics workflows digitised?",
      "Are exception reports automated instead of manually assembled?",
      "Are teams still relying heavily on spreadsheets?",
      "Are standard operating processes documented and followed?",
    ],
  },
  {
    id: "workforce",
    title: "Workforce AI Literacy",
    short: "AI Literacy",
    weight: 0.95,
    questions: [
      "Do supply chain managers understand what AI can and cannot do?",
      "Have staff received training on digital tools or AI?",
      "Are teams comfortable using analytics tools?",
      "Is there internal resistance to AI adoption?",
    ],
  },
  {
    id: "leadership",
    title: "Leadership Commitment",
    short: "Leadership",
    weight: 1.1,
    questions: [
      "Is leadership actively supporting AI adoption?",
      "Is budget allocated for AI or data transformation?",
      "Are AI goals linked to business priorities?",
      "Is there a senior owner for AI or digital transformation?",
    ],
  },
  {
    id: "coordination",
    title: "Cross-Functional Coordination",
    short: "Coordination",
    weight: 1,
    questions: [
      "Do supply chain, IT, procurement, finance and operations collaborate effectively?",
      "Are data owners clearly defined?",
      "Are technology decisions made jointly across departments?",
      "Are communication channels between teams strong?",
    ],
  },
  {
    id: "governance",
    title: "Governance and Compliance",
    short: "Governance",
    weight: 1.2,
    questions: [
      "Are data privacy and security responsibilities clear?",
      "Is there a policy for AI-assisted decision-making?",
      "Are audit trails maintained for key decisions?",
      "Are risks around bias, errors and accountability considered?",
    ],
  },
  {
    id: "change",
    title: "Change Management Readiness",
    short: "Change",
    weight: 0.9,
    questions: [
      "Are teams open to changing current processes?",
      "Is there a plan for training and adoption?",
      "Are process owners involved early in technology decisions?",
      "Are success metrics defined before new tools are implemented?",
    ],
  },
];

const labels = {
  1: "Very weak",
  2: "Weak",
  3: "Developing",
  4: "Strong",
  5: "Advanced",
};

const industries = ["Manufacturing", "Retail", "Distribution", "Logistics", "Healthcare", "Other"];

const goals = [
  "Supplier risk",
  "Stockout prevention",
  "Inventory exceptions",
  "Demand forecasting",
  "Purchase order prioritisation",
  "Logistics delays",
];

const profileTemplate = {
  company: "",
  industry: "Manufacturing",
  teamSize: "50-250",
  mainGoal: "Supplier risk",
  currentSystems: "",
};

const gapCopy = {
  data: {
    why: "AI recommendations are only as reliable as the supplier, inventory and logistics data feeding them.",
    risk: "Poor master data can create misleading forecasts, false alerts and low trust in recommendations.",
    fix: "Profile critical datasets, assign owners and standardise priority supplier, SKU and location fields.",
  },
  process: {
    why: "AI performs best when workflows and exceptions are digitised, repeatable and measurable.",
    risk: "Manual work makes it hard to detect patterns, measure outcomes or automate decisions.",
    fix: "Document exception paths and automate high-volume reporting before adding advanced AI.",
  },
  workforce: {
    why: "Teams need practical AI literacy to interpret outputs and know when judgement is required.",
    risk: "Low confidence can lead to resistance, over-trust or inconsistent adoption.",
    fix: "Train managers on AI limits, explainability and decision accountability using real supply-chain examples.",
  },
  leadership: {
    why: "AI pilots need sponsorship, budget and a clear link to operating priorities.",
    risk: "Without ownership, pilots stall after experimentation and fail to scale.",
    fix: "Name a senior owner and connect one narrow use case to a measurable business outcome.",
  },
  coordination: {
    why: "Supply-chain AI crosses IT, procurement, finance, operations and data ownership boundaries.",
    risk: "Fragmented decisions create duplicated tools, data access delays and unclear accountability.",
    fix: "Create a joint working group with named data, process and technology owners.",
  },
  governance: {
    why: "AI-assisted decisions need rules for privacy, security, auditability and human oversight.",
    risk: "Unclear governance can create compliance exposure and unsafe automated recommendations.",
    fix: "Define approval rules, audit trails and human review checkpoints before the pilot.",
  },
  change: {
    why: "AI value depends on adoption in the operating process, not just model performance.",
    risk: "Teams may bypass recommendations if success metrics, training and ownership are unclear.",
    fix: "Build an adoption plan with process owners and define how decision quality will be measured.",
  },
};

const readinessLevels = [
  { min: 0, label: "Foundation Required", tone: "bg-red-50 text-danger border-red-200" },
  { min: 45, label: "Developing", tone: "bg-amber-50 text-warning border-amber-200" },
  { min: 62, label: "Pilot Ready With Controls", tone: "bg-blue-50 text-slateblue border-blue-200" },
  { min: 78, label: "Ready to Pilot", tone: "bg-emerald-50 text-harbor border-emerald-200" },
  { min: 90, label: "Scale Ready", tone: "bg-teal-50 text-harbor border-teal-200" },
];

const sampleScores = {
  data: 40,
  process: 50,
  workforce: 60,
  leadership: 75,
  coordination: 64,
  governance: 42,
  change: 62,
};

function initialAnswers() {
  return dimensions.reduce((acc, dimension) => {
    acc[dimension.id] = {
      ratings: Array(dimension.questions.length).fill(3),
      notes: "",
    };
    return acc;
  }, {});
}

function maturity(score) {
  return [...readinessLevels].reverse().find((level) => score >= level.min);
}

function calculateWeightedOverall(scores) {
  const weightedTotal = dimensions.reduce((sum, dimension) => sum + scores[dimension.id] * dimension.weight, 0);
  const totalWeight = dimensions.reduce((sum, dimension) => sum + dimension.weight, 0);
  return Math.round(weightedTotal / totalWeight);
}

function pilotRecommendation(report) {
  const weakest = report.gaps[0]?.id;
  const goal = report.mainGoal || "Supplier risk";

  if (report.overall < 45) return "Do not start an AI pilot yet. Run a 30-day data and governance remediation sprint first.";
  if (weakest === "data") return `Start with a ${goal.toLowerCase()} dashboard and data-quality workflow before predictive AI.`;
  if (weakest === "governance") return `Pilot ${goal.toLowerCase()} with human approval gates, audit logging and model-output review.`;
  if (weakest === "process") return `Pilot ${goal.toLowerCase()} as an exception-management assistant inside one documented workflow.`;
  return `Run a narrow ${goal.toLowerCase()} AI assistant pilot with clear owners, controls and outcome metrics.`;
}

function calculateReport(answers, profile = {}) {
  const scores = dimensions.reduce((acc, dimension) => {
    const values = answers[dimension.id].ratings;
    acc[dimension.id] = Math.round((values.reduce((sum, value) => sum + value, 0) / (values.length * 5)) * 100);
    return acc;
  }, {});

  return buildReport(scores, profile, answers);
}

function buildReport(scores, profile = {}, answers = initialAnswers()) {
  const overall = calculateWeightedOverall(scores);
  const ranked = [...dimensions].sort((a, b) => scores[b.id] - scores[a.id]);
  const strengths = ranked.slice(0, 3);
  const gaps = [...ranked].reverse().slice(0, 3);
  const blockers = dimensions.filter((dimension) => scores[dimension.id] < 50);
  const level = maturity(overall);
  const company = profile.company?.trim() || "Your organisation";
  const strongest = strengths[0]?.short.toLowerCase();
  const weakest = gaps.map((gap) => gap.short.toLowerCase()).join(", ");
  const summary =
    `${company} scored ${overall}/100, placing it in the ${level.label} stage of supply-chain AI readiness. ` +
    `${strongest} is currently the strongest area, while ${weakest} need attention before AI can create reliable operating value.`;

  const report = {
    ...profile,
    scores,
    answers,
    overall,
    level,
    strengths,
    gaps,
    blockers,
    summary,
  };

  return {
    ...report,
    recommendedFirstUseCase: pilotRecommendation(report),
    nextStep:
      blockers.length > 0
        ? `Resolve the ${blockers[0].short.toLowerCase()} blocker first, then test one controlled ${profile.mainGoal?.toLowerCase() || "supplier risk"} pilot.`
        : `Move into a controlled ${profile.mainGoal?.toLowerCase() || "supplier risk"} pilot with defined owners, success metrics and human review.`,
  };
}

function sampleReport() {
  return buildReport(sampleScores, {
    company: "Apex Components Ltd.",
    industry: "Manufacturing",
    teamSize: "250-1,000",
    mainGoal: "Supplier risk",
    currentSystems: "ERP, WMS and supplier scorecards with manual exception reporting.",
  });
}

export default function Home() {
  const [view, setView] = useState("home");
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState(profileTemplate);
  const [answers, setAnswers] = useState(initialAnswers);
  const [report, setReport] = useState(null);
  const [toast, setToast] = useState("");

  const progress = Math.round(((step + 1) / dimensions.length) * 100);
  const activeDimension = dimensions[step];

  const completedCount = useMemo(
    () => Object.values(answers).flatMap((section) => section.ratings).filter(Boolean).length,
    [answers],
  );

  const canStart = profile.company.trim().length > 1;

  function updateRating(questionIndex, value) {
    setAnswers((current) => ({
      ...current,
      [activeDimension.id]: {
        ...current[activeDimension.id],
        ratings: current[activeDimension.id].ratings.map((rating, index) =>
          index === questionIndex ? value : rating,
        ),
      },
    }));
  }

  function updateNotes(value) {
    setAnswers((current) => ({
      ...current,
      [activeDimension.id]: {
        ...current[activeDimension.id],
        notes: value,
      },
    }));
  }

  function submitAssessment() {
    setReport(calculateReport(answers, profile));
    setView("report");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function restart() {
    setAnswers(initialAnswers());
    setReport(null);
    setStep(0);
    setView("home");
    setToast("");
  }

  function showSampleReport() {
    setReport(sampleReport());
    setView("report");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function copySummary() {
    if (!report) return;
    await navigator.clipboard.writeText(`${report.summary}\n\nRecommended next step: ${report.nextStep}`);
    notify("Executive summary copied.");
  }

  function printReport() {
    window.print();
  }

  function notify(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2600);
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Shell toast={toast}>
        {view === "home" && (
          <Homepage
            profile={profile}
            canStart={canStart}
            onProfile={setProfile}
            onStart={() => (canStart ? setView("assessment") : notify("Enter a company name to start."))}
            onSample={showSampleReport}
          />
        )}
        {view === "assessment" && (
          <Assessment
            activeDimension={activeDimension}
            answers={answers[activeDimension.id]}
            completedCount={completedCount}
            dimensions={dimensions}
            progress={progress}
            step={step}
            onBack={() => (step === 0 ? setView("home") : setStep((current) => current - 1))}
            onNext={() => setStep((current) => current + 1)}
            onRating={updateRating}
            onNotes={updateNotes}
            onSubmit={submitAssessment}
          />
        )}
        {view === "report" && report && (
          <Report
            report={report}
            onCopy={copySummary}
            onPrint={printReport}
            onRestart={restart}
            onWorkshop={() => notify("Roadmap workshop booking will be available in the next version.")}
          />
        )}
      </Shell>
    </main>
  );
}

function Shell({ children, toast }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-7 lg:px-10">
      <header className="mb-8 flex items-center justify-between gap-4 print:hidden">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-sm font-black tracking-tight text-white shadow-soft">
            SNS
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-harbor">SNS Solutions</p>
            <p className="text-lg font-bold text-ink">SupplyAI Readiness</p>
          </div>
        </div>
        <Badge>Working MVP</Badge>
      </header>
      {children}
      {toast && (
        <div className="fixed bottom-5 right-5 z-20 rounded-lg border border-line bg-white px-5 py-3 text-sm font-semibold text-ink shadow-card print:hidden">
          {toast}
        </div>
      )}
    </div>
  );
}

function Homepage({ profile, canStart, onProfile, onStart, onSample }) {
  return (
    <div className="rise-in">
      <section className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="pt-3">
          <Badge>Assess before you invest</Badge>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[1.02] tracking-tight text-ink md:text-7xl">
            Supply chain AI readiness, scored in one diagnostic.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Evaluate whether your data, processes, governance and teams are ready for a practical AI pilot. The output is
            a scored report with priority gaps, blockers and a 30/60/90-day action plan.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <ProofStat value="7" label="readiness dimensions" />
            <ProofStat value="28" label="operating questions" />
            <ProofStat value="90" label="day roadmap" />
          </div>
        </div>

        <Card className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <Badge>Start assessment</Badge>
              <h2 className="mt-3 text-2xl font-bold text-ink">Company profile</h2>
            </div>
            <button type="button" onClick={onSample} className="text-sm font-bold text-harbor hover:text-teal-800">
              View sample report
            </button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Company name" className="sm:col-span-2">
              <input
                value={profile.company}
                onChange={(event) => onProfile({ ...profile, company: event.target.value })}
                className="input"
                placeholder="Example: Apex Components"
              />
            </Field>
            <Field label="Industry">
              <select
                value={profile.industry}
                onChange={(event) => onProfile({ ...profile, industry: event.target.value })}
                className="input"
              >
                {industries.map((industry) => (
                  <option key={industry}>{industry}</option>
                ))}
              </select>
            </Field>
            <Field label="Team size">
              <select
                value={profile.teamSize}
                onChange={(event) => onProfile({ ...profile, teamSize: event.target.value })}
                className="input"
              >
                {["1-50", "50-250", "250-1,000", "1,000+"].map((size) => (
                  <option key={size}>{size}</option>
                ))}
              </select>
            </Field>
            <Field label="Priority AI goal">
              <select
                value={profile.mainGoal}
                onChange={(event) => onProfile({ ...profile, mainGoal: event.target.value })}
                className="input"
              >
                {goals.map((goal) => (
                  <option key={goal}>{goal}</option>
                ))}
              </select>
            </Field>
            <Field label="Current systems" className="sm:col-span-2">
              <textarea
                value={profile.currentSystems}
                onChange={(event) => onProfile({ ...profile, currentSystems: event.target.value })}
                rows={3}
                className="input resize-none"
                placeholder="ERP, WMS, supplier portal, spreadsheets..."
              />
            </Field>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-md text-sm leading-6 text-slate-600">
              The company profile personalises the report and first pilot recommendation.
            </p>
            <Button onClick={onStart} disabled={!canStart}>
              Start Diagnostic
            </Button>
          </div>
        </Card>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          ["Find readiness blockers", "Identify gaps that would cause AI pilots to fail or stall."],
          ["Prioritise a first pilot", "Match the AI goal to the organisation's current operating maturity."],
          ["Export a client-ready report", "Copy the executive summary or print the report as a PDF."],
        ].map(([title, text]) => (
          <Card key={title} className="p-5">
            <h3 className="text-lg font-bold text-ink">{title}</h3>
            <p className="mt-3 leading-7 text-slate-600">{text}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}

function Assessment({
  activeDimension,
  answers,
  completedCount,
  dimensions,
  progress,
  step,
  onBack,
  onNext,
  onRating,
  onNotes,
  onSubmit,
}) {
  const isLast = step === dimensions.length - 1;

  return (
    <section className="rise-in grid gap-6 lg:grid-cols-[300px_1fr]">
      <aside className="rounded-xl border border-line bg-white/90 p-5 shadow-card">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-harbor">Diagnostic progress</p>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-harbor transition-all" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-3 text-sm text-slate-600">
          Step {step + 1} of {dimensions.length}. {completedCount} ratings captured.
        </p>
        <div className="mt-6 space-y-2">
          {dimensions.map((dimension, index) => (
            <div
              key={dimension.id}
              className={`rounded-lg border px-4 py-3 text-sm font-semibold ${
                index === step ? "border-harbor bg-mint text-harbor" : "border-line bg-white text-slate-600"
              }`}
            >
              {index + 1}. {dimension.short}
            </div>
          ))}
        </div>
      </aside>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge>1 = Very weak, 5 = Advanced</Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink">{activeDimension.title}</h2>
            <p className="mt-2 text-sm text-slate-600">
              Weight: {activeDimension.weight}x. Data and governance carry more influence in the overall score.
            </p>
          </div>
          <span className="rounded-full bg-fog px-4 py-2 text-sm font-semibold text-slate-600">
            {progress}% complete
          </span>
        </div>

        <div className="mt-7 space-y-5">
          {activeDimension.questions.map((question, questionIndex) => (
            <div key={question} className="rounded-xl border border-line bg-fog/70 p-5">
              <p className="font-semibold text-ink">{question}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-5">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => onRating(questionIndex, value)}
                    className={`min-h-20 rounded-lg border px-3 py-3 text-left transition ${
                      answers.ratings[questionIndex] === value
                        ? "border-harbor bg-harbor text-white shadow-soft"
                        : "border-line bg-white text-slate-600 hover:border-harbor"
                    }`}
                  >
                    <span className="block text-lg font-bold">{value}</span>
                    <span className="text-xs">{labels[value]}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <label className="mt-6 block">
          <span className="text-sm font-semibold text-slate-700">Notes or evidence</span>
          <textarea
            value={answers.notes}
            onChange={(event) => onNotes(event.target.value)}
            rows={4}
            className="input mt-2 resize-none"
            placeholder="Add examples, systems, constraints or stakeholder context..."
          />
        </label>

        <div className="mt-7 flex flex-wrap justify-between gap-3">
          <Button variant="secondary" onClick={onBack}>
            Back
          </Button>
          {isLast ? <Button onClick={onSubmit}>Generate Report</Button> : <Button onClick={onNext}>Next Section</Button>}
        </div>
      </Card>
    </section>
  );
}

function Report({ report, onCopy, onPrint, onRestart, onWorkshop }) {
  return (
    <div className="rise-in space-y-6 print:space-y-4">
      <section className="grid gap-6 lg:grid-cols-[340px_1fr]">
        <Card className="bg-ink text-white print:bg-white print:text-ink">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-mint print:text-harbor">
            AI readiness report
          </p>
          <h1 className="mt-3 text-3xl font-bold">{report.company || "Readiness assessment"}</h1>
          <p className="mt-1 text-mint print:text-slate-600">
            {report.industry} | {report.teamSize} employees | {report.mainGoal}
          </p>
          <div className="mt-8">
            <ScoreRing score={report.overall} light />
          </div>
          <div className="mt-6">
            <span className={`inline-flex rounded-full border px-4 py-2 text-sm font-bold ${report.level.tone}`}>
              {report.level.label}
            </span>
          </div>
        </Card>

        <Card>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Badge>Executive Summary</Badge>
              <h2 className="mt-4 text-3xl font-bold text-ink">Practical readiness profile</h2>
            </div>
            <div className="flex flex-wrap gap-2 print:hidden">
              <Button variant="secondary" onClick={onCopy}>
                Copy Summary
              </Button>
              <Button variant="secondary" onClick={onPrint}>
                Print / PDF
              </Button>
            </div>
          </div>
          <p className="mt-5 text-lg leading-8 text-slate-700">{report.summary}</p>
          <p className="mt-4 rounded-lg bg-mint p-4 font-semibold text-harbor">{report.recommendedFirstUseCase}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Snapshot label="Blockers" value={report.blockers.length} />
            <Snapshot label="Top gap" value={report.gaps[0].short} />
            <Snapshot label="Pilot goal" value={report.mainGoal || "Supplier risk"} />
          </div>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <h2 className="text-2xl font-bold text-ink">Weighted Readiness Scores</h2>
          <div className="mt-5 space-y-4">
            {dimensions.map((dimension) => (
              <Metric key={dimension.id} label={dimension.title} value={report.scores[dimension.id]} />
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold text-ink">Strengths and Gaps</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <ScoreList title="Top strengths" items={report.strengths} scores={report.scores} />
            <ScoreList title="Top gaps" items={report.gaps} scores={report.scores} danger />
          </div>
          {report.blockers.length > 0 && (
            <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-sm font-bold text-danger">Readiness blockers</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {report.blockers.map((item) => item.short).join(", ")} scored below 50%. Address these before scaling an
                AI workflow beyond a controlled pilot.
              </p>
            </div>
          )}
        </Card>
      </section>

      <Card>
        <h2 className="text-2xl font-bold text-ink">Priority Gap Analysis</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {report.gaps.map((gap) => (
            <div key={gap.id} className="rounded-xl border border-line bg-fog p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-bold text-ink">{gap.title}</h3>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-danger">
                  {report.scores[gap.id]}%
                </span>
              </div>
              <Gap label="Why it matters" text={gapCopy[gap.id].why} />
              <Gap label="Risk created" text={gapCopy[gap.id].risk} />
              <Gap label="Fix first" text={gapCopy[gap.id].fix} />
              {report.answers?.[gap.id]?.notes && (
                <Gap label="Assessment note" text={report.answers[gap.id].notes} />
              )}
            </div>
          ))}
        </div>
      </Card>

      <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <h2 className="text-2xl font-bold text-ink">First Pilot Brief</h2>
          <p className="mt-4 rounded-lg bg-ink p-5 text-lg font-semibold leading-7 text-white">
            {report.recommendedFirstUseCase}
          </p>
          <div className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
            <p>
              Success metric: reduce manual exception review time or improve decision accuracy in the selected workflow.
            </p>
            <p>Control: keep human approval for operational decisions until audit data proves reliability.</p>
          </div>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold text-ink">30/60/90-Day Roadmap</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {roadmapFor(report).map((phase) => (
              <div key={phase.period} className="rounded-xl border border-line bg-white p-5 shadow-soft">
                <p className="font-bold text-harbor">{phase.period}</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                  {phase.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-harbor" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <Badge>Suggested Next Step</Badge>
            <p className="mt-3 max-w-4xl text-xl font-semibold leading-8 text-ink">{report.nextStep}</p>
          </div>
          <div className="flex flex-wrap gap-3 print:hidden">
            <Button onClick={onWorkshop}>Book Roadmap Workshop</Button>
            <Button variant="secondary" onClick={onRestart}>
              Restart Diagnostic
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function roadmapFor(report) {
  const gap = report.gaps[0]?.short || "readiness";
  const goal = report.mainGoal || "pilot";

  return [
    {
      period: "First 30 days",
      items: [
        `Confirm owners for ${gap.toLowerCase()} remediation`,
        "Map source systems and data handoffs",
        "Define pilot workflow and success metric",
        "Agree human-review and approval rules",
      ],
    },
    {
      period: "Days 31-60",
      items: [
        "Clean priority records and document exceptions",
        "Create pilot backlog and risk register",
        "Train managers on AI output review",
        `Prototype ${goal.toLowerCase()} workflow`,
      ],
    },
    {
      period: "Days 61-90",
      items: [
        "Run controlled pilot with audit trail",
        "Measure adoption and decision quality",
        "Review governance findings",
        "Decide whether to scale, pause or remediate",
      ],
    },
  ];
}

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function ProofStat({ value, label }) {
  return (
    <div className="rounded-lg border border-line bg-white/80 p-4 shadow-soft">
      <p className="text-3xl font-black text-ink">{value}</p>
      <p className="mt-1 text-sm font-semibold text-slate-600">{label}</p>
    </div>
  );
}

function Snapshot({ label, value }) {
  return (
    <div className="rounded-lg border border-line bg-fog p-4">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className="mt-2 text-lg font-black text-ink">{value}</p>
    </div>
  );
}

function ScoreList({ title, items, scores, danger = false }) {
  return (
    <div>
      <p className={`text-sm font-semibold uppercase tracking-wider ${danger ? "text-danger" : "text-harbor"}`}>
        {title}
      </p>
      <div className="mt-3 space-y-2">
        {items.map((item) => (
          <Pill key={item.id} danger={danger}>
            {item.title} - {scores[item.id]}%
          </Pill>
        ))}
      </div>
    </div>
  );
}

function Gap({ label, text }) {
  return (
    <>
      <p className="mt-4 text-sm font-bold text-slate-700">{label}</p>
      <p className="mt-1 leading-6 text-slate-600">{text}</p>
    </>
  );
}

function Button({ children, onClick, variant = "primary", disabled = false }) {
  const styles =
    variant === "primary"
      ? "bg-harbor text-white hover:bg-teal-800 disabled:bg-slate-300"
      : "border border-line bg-white text-ink hover:border-harbor hover:text-harbor";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg px-5 py-3 text-sm font-bold shadow-soft transition disabled:cursor-not-allowed ${styles}`}
    >
      {children}
    </button>
  );
}

function Card({ children, className = "", style }) {
  return (
    <div style={style} className={`rounded-xl border border-line bg-white/90 p-6 shadow-card backdrop-blur ${className}`}>
      {children}
    </div>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex rounded-full border border-line bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-harbor">
      {children}
    </span>
  );
}

function Pill({ children, danger = false }) {
  return (
    <div className={`rounded-lg px-4 py-3 text-sm font-semibold ${danger ? "bg-red-50 text-danger" : "bg-mint text-harbor"}`}>
      {children}
    </div>
  );
}

function Metric({ label, value, light = false }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4">
        <span className={`text-sm font-semibold ${light ? "text-white" : "text-slate-700"}`}>{label}</span>
        <span className={`text-sm font-bold ${light ? "text-mint" : "text-ink"}`}>{value}%</span>
      </div>
      <div className={`h-3 overflow-hidden rounded-full ${light ? "bg-white/15" : "bg-slate-100"}`}>
        <div className="h-full rounded-full bg-harbor" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function ScoreRing({ score, light = false }) {
  const angle = score * 3.6;
  return (
    <div
      className="grid h-32 w-32 place-items-center rounded-full"
      style={{ background: `conic-gradient(#0f766e ${angle}deg, ${light ? "rgba(255,255,255,0.16)" : "#e8eef2"} 0deg)` }}
    >
      <div className={`grid h-24 w-24 place-items-center rounded-full ${light ? "bg-ink" : "bg-white"}`}>
        <div className="text-center">
          <p className={`text-4xl font-black ${light ? "text-white" : "text-ink"}`}>{score}</p>
          <p className={`text-xs font-bold ${light ? "text-mint" : "text-slate-500"}`}>/100</p>
        </div>
      </div>
    </div>
  );
}
