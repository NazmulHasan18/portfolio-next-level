export type WorkExperience = {
  id: string;
  type: "work";
  role: string;
  company: string;
  startMonth: string;
  endMonth: string | null;
  description: string;
  tags: string[];
};

type EducationExperience = {
  id: string;
  type: "education";
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
};

export type ExperienceItem = WorkExperience | EducationExperience;

// Add future work roles here, newest first. The timeline, role summary, highlights,
// and experience total all use this list.
export const workExperience: WorkExperience[] = [
  {
    id: "aironauts-full-stack-engineer",
    type: "work",
    role: "Full Stack Engineer",
    company: "Aironauts Technologies Pvt Ltd · Dhaka, Bangladesh",
    startMonth: "2026-08",
    endMonth: null,
    description:
      "Build and maintain SaaS product features across frontend and backend. Work includes AI-assisted candidate sourcing, email and LinkedIn outreach, interview scheduling, ATS integrations, custom SMTP delivery, and CSV imports. Also handle Figma-led screen redesigns, dark mode, MongoDB index cleanup, slow API audits, data provider improvements, security, and product bug fixes.",
    tags: [
      "Next.js",
      "React",
      "Node.js",
      "MongoDB",
      "AI Workflows",
      "Candidate Sourcing",
      "LinkedIn InMail & Email",
      "Interview Scheduling",
      "ATS Integrations",
      "SMTP & CSV",
      "API Performance",
      "Security & Dark Mode",
    ],
  },
  {
    id: "skygoal-backend-developer",
    type: "work",
    role: "Backend Developer",
    company: "SkyGoal Innova Technologies Pvt Ltd · Delhi, India",
    startMonth: "2024-05",
    endMonth: "2026-04",
    description:
      "Built and maintained backend services, APIs, database features, and integrations for production web applications.",
    tags: ["Node.js", "REST APIs", "MongoDB", "Integrations", "Performance"],
  },
  {
    id: "skygoal-backend-intern",
    type: "work",
    role: "Backend Developer Intern",
    company: "SkyGoal Innova Technologies Pvt Ltd · Delhi, India",
    startMonth: "2024-02",
    endMonth: "2024-04",
    description:
      "Developed server-side features, managed database operations, and integrated APIs with a focus on secure backend functionality.",
    tags: ["REST APIs", "Database", "Authentication", "Backend Development"],
  },
  {
    id: "sponskart-full-stack-intern",
    type: "work",
    role: "Full Stack Developer Intern",
    company: "Sponskart India · Delhi, India",
    startMonth: "2023-08",
    endMonth: "2023-11",
    description:
      "Developed web platform features, resolved product issues, and supported testing and performance improvements.",
    tags: ["Feature Development", "Testing", "Performance", "Web Development"],
  },
];

export const educationExperience: EducationExperience[] = [
  {
    id: "national-university-mathematics",
    type: "education",
    role: "Bachelor of Science in Mathematics",
    company: "National University",
    period: "Jul 2020 - Jun 2024",
    description:
      "Studied mathematical foundations, problem solving, analytical reasoning, and statistics.",
    tags: ["Mathematics", "Statistics", "Problem Solving"],
  },
];

export const experienceHistory: ExperienceItem[] = [...workExperience, ...educationExperience];

function monthIndex(value: string): number {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
}

export function getExperienceYears(asOf = new Date()): number {
  const currentMonth = asOf.getFullYear() * 12 + asOf.getMonth();
  const intervals = workExperience
    .map(({ startMonth, endMonth }) => ({
      start: monthIndex(startMonth),
      end: endMonth ? monthIndex(endMonth) + 1 : currentMonth + 1,
    }))
    .filter(({ start, end }) => start < end)
    .sort((a, b) => a.start - b.start);

  let coveredMonths = 0;
  let intervalStart = -1;
  let intervalEnd = -1;

  for (const interval of intervals) {
    if (interval.start > intervalEnd) {
      if (intervalStart >= 0) coveredMonths += intervalEnd - intervalStart;
      intervalStart = interval.start;
      intervalEnd = interval.end;
    } else {
      intervalEnd = Math.max(intervalEnd, interval.end);
    }
  }

  if (intervalStart >= 0) coveredMonths += intervalEnd - intervalStart;
  return Math.floor(coveredMonths / 12);
}

export function formatExperiencePeriod(item: ExperienceItem): string {
  if (item.type === "education") return item.period;

  const formatMonth = (value: string) => {
    const [year, month] = value.split("-").map(Number);
    return new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(
      new Date(Date.UTC(year, month - 1, 1)),
    );
  };

  return `${formatMonth(item.startMonth)} - ${item.endMonth ? formatMonth(item.endMonth) : "Present"}`;
}
