import {
  aboutConfig,
  certifications,
  education,
  experiences,
  personalInfo,
  projects,
  skillCategories,
} from "@/config";

/** Answers from the portfolio's own data, for when no AI key is set. */
export function plainAnswer(question: string): string {
  const q = question.toLowerCase();
  const has = (...words: string[]) => words.some((word) => q.includes(word));
  if (has("project", "built", "portfolio"))
    return `**Projects**\n\n${projects
      .map((p) => `- **${p.name}**: ${p.description}${p.url ? ` [Open](${p.url})` : ""}`)
      .join("\n")}`;
  if (has("education", "school", "study", "degree", "certif"))
    return `**Education**\n\n${education
      .map((e) => `- ${e.degree}, ${e.institution} (${e.startDate} to ${e.endDate})`)
      .join("\n")}\n\n**Certificates**\n\n${certifications
      .map((c) => `- ${c.name} (${c.date})`)
      .join("\n")}`;
  if (has("hire", "contact", "available", "availability", "reach", "email"))
    return `${personalInfo.availability.message}. The best way to reach ${personalInfo.firstName}: [${personalInfo.contact}](https://${personalInfo.contact})`;
  if (has("experience", "work", "job", "company", "career"))
    return `**Work**\n\n${experiences
      .map((e) => `- **${e.role}**, ${e.company} (${e.period})`)
      .join("\n")}`;
  if (has("language", "speak"))
    return aboutConfig.languages.map((l) => `- ${l.language}: ${l.proficiency}`).join("\n");
  if (has("skill", "tech", "stack", "know"))
    return `**Skills**\n\n${skillCategories
      .map((c) => `- **${c.name}**: ${c.skills.map((s) => s.name).join(", ")}`)
      .join("\n")}`;
  if (has("blog", "article", "write", "post")) return "The articles are on the [blog page](/blog).";
  return `${personalInfo.summary}\n\nAsk me about **projects**, **skills**, **experience**, **education** or **contact**.`;
}
