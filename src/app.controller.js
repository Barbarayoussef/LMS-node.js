import express from "express";
import authRouter from "./modules/auth/auth.controller.js";
import { databaseConnection } from "./database/connection.js";
import usersRouter from "./modules/users/users.controller.js";
import courseRouter from "./modules/courses/courses.controller.js";
import sessionRouter from "./modules/sessions/session.controller.js";
import questionRouter from "./modules/questions/question.controller.js";
import subscribeRouter from "./modules/subscription/subscription.controller.js";

export const bootstrap = () => {
  const app = express();
  app.use(express.json());
  databaseConnection();
  app.use("/api/auth", authRouter);
  app.use("/api/users", usersRouter);
  app.use("/api/courses", courseRouter);
  app.use("/api", sessionRouter);
  app.use("/", questionRouter);
  app.use("/api", subscribeRouter);

  app.listen(3000, () => {
    console.log("server started");
  });
};
