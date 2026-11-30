import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { callGemini } from "./gemini";

const StudyPlanSchema = z.object({
  goal: z.string().min(3).max(500),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  hoursPerWeek: z.number().int().min(1).max(80),
  daysPerWeek: z.number().int().min(1).max(7),
  durationWeeks: z.number().int().min(1).max(52),
  preferredStyle: z.string().min(2).max(200),
  constraints: z.string().max(500).optional().default(""),
});

export const createStudyPlan = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => StudyPlanSchema.parse(data))
  .handler(async ({ data }) => {
    const system = `You are Certify's expert learning-plan coach. Create a realistic study plan that fits the learner's exact time constraints. Return only JSON with this shape: {"title":string,"overview":string,"weeklyFocus":[{"week":number,"focus":string,"milestone":string}],"schedule":[{"day":"string","minutes":number,"focus":string,"tasks":[string]}],"habits":[string],"assessmentPlan":string,"firstStep":string}. Keep tasks concrete and achievable. Never schedule more minutes than the learner's weekly hours allow.`;
    const user = `Create a personalized study plan.
Goal: ${data.goal}
Current level: ${data.level}
Available hours per week: ${data.hoursPerWeek}
Study days per week: ${data.daysPerWeek}
Duration: ${data.durationWeeks} weeks
Preferred style: ${data.preferredStyle}
Constraints: ${data.constraints || "None"}`;
    const raw = await callGemini(system, user, true, 0.45);
    return JSON.parse(raw);
  });
