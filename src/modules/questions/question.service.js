import { questionModel } from "../../models/question.model.js";
import { sessionModel } from "../../models/session.model.js";
import { courseModel } from "../../models/course.model.js";
import { enrollmentModel } from "../../models/enrollment.model.js";

export const addQuestion = async (req, res) => {
  let { sessionId } = req.params;
  let teacherId = req.user.id;

  let session = await sessionModel.findById(sessionId);
  let course = await courseModel.findById(session.course);
  if (course.teacher.toString() != teacherId.toString()) {
    return res.status(400).json({
      message: "You are not authorized to add question to this session",
    });
  }
  let { text, options, correctAnswerIndex } = req.body;

  let question = await questionModel.create({
    session: sessionId,
    text,
    options,
    correctAnswerIndex,
  });
  return res
    .status(200)
    .json({ message: "Question added successfully", question });
};

export const getQuestionsOnSession = async (req, res) => {
  let { sessionId } = req.params;
  let id = req.user.id;
  let session = await sessionModel.findById(sessionId);
  if (!session) {
    return res.status(400).json({ message: "Session not found" });
  }
  let enrollment = await enrollmentModel.findOne({
    student: id,
    course: session.course,
  });
  if (!enrollment) {
    return res
      .status(400)
      .json({ message: "You are not enrolled in this course" });
  }

  let questions = await questionModel
    .find({ session: sessionId })
    .select("-__v -correctAnswerIndex");
  if (questions.length === 0)
    return res.status(400).json({ message: "No questions found" });
  return res.status(200).json({ questions });
};

export const deleteQuestion = async (req, res) => {
  let { id } = req.params;
  let question = await questionModel.findById(id);
  if (!question) {
    return res.status(400).json({ message: "Question not found" });
  }
  let session = await sessionModel.findById(question.session);
  let course = await courseModel.findById(session.course);
  if (course.teacher.toString() != req.user.id.toString()) {
    return res
      .status(400)
      .json({ message: "You are not authorized to delete this question" });
  }
  await questionModel.findByIdAndDelete(id);
  return res.status(200).json({ message: "Question deleted successfully" });
};

export const editQuestion = async (req, res) => {
  let { id } = req.params;
  let question = await questionModel.findById(id);
  if (!question) {
    return res.status(400).json({ message: "Question not found" });
  }
  let session = await sessionModel.findById(question.session);
  let course = await courseModel.findById(session.course);
  if (course.teacher.toString() != req.user.id.toString()) {
    return res
      .status(400)
      .json({ message: "You are not authorized to delete this question" });
  }
  let { text, options, correctAnswerIndex } = req.body;
  text = text || question.text;
  options = options || question.options;
  correctAnswerIndex = correctAnswerIndex || question.correctAnswerIndex;
  let updatedQuestion = await questionModel.findByIdAndUpdate(
    id,
    {
      text,
      options,
      correctAnswerIndex,
    },
    { new: true },
  );
  return res
    .status(200)
    .json({ message: "Question updated successfully", updatedQuestion });
};

export const submitAnswer = async (req, res) => {
  let { sessionId } = req.params;
  let { answer } = req.body;
  let session = await sessionModel.findById(sessionId);
  console.log(session);

  if (!session) {
    return res.status(400).json({ message: "Session not found" });
  }
  let enrollment = await enrollmentModel.findOne({
    student: req.user.id,
    course: session.course,
  });
  if (!enrollment) {
    return res
      .status(400)
      .json({ message: "You are not enrolled in this course" });
  }
  let score = 0;
  let questions = await questionModel.find({ session: session._id });
  console.log("heeere", questions);
  let rightAnswer = "";
  questions.map((question, index) => {
    console.log("question", question);
    console.log("answer", answer[index]);
    console.log("check", question.options[question.correctAnswerIndex]);
    rightAnswer = question.options[question.correctAnswerIndex];

    if (rightAnswer == answer[index]) {
      score++;
    } else {
      score = score;
    }
  });
  let total = questions.length;
  let percentage = (score / total) * 100;
  if (percentage < 70) {
    return res.status(400).json({ message: "You have failed the test" });
  }
  console.log("enrollment", enrollment);
  console.log("session", session._id);

  enrollment.completeSessions.push(session._id);
  await enrollment.save();
  return res.status(200).json({ message: "you passes the test" });
};
