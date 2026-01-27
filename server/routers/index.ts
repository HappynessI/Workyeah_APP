import { router } from "../trpc";
import { userRouter } from "./user";
import { projectRouter } from "./project";
import { workflowRouter } from "./workflow";
import { teamRouter } from "./team";
import { recruitmentRouter } from "./recruitment";
import { adminRouter } from "./admin";

export const appRouter = router({
  user: userRouter,
  project: projectRouter,
  workflow: workflowRouter,
  team: teamRouter,
  recruitment: recruitmentRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;

