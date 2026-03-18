import { courseModel } from "../../models/course.model.js";
import { enrollmentModel } from "../../models/enrollment.model.js";
import { transactionModel } from "../../models/transaction.model.js";
import { userModel } from "../../models/user.model.js";

export const addSubscription = async (req, res) => {
  let { id } = req.params;
  let studentId = req.user.id;
  let course = await courseModel.findById(id);
  if (!course) {
    return res.status(400).json({ message: "Course not found" });
  }
  let teacher = await userModel.findById(course.teacher);
  if (course.price === 0) {
    let transaction = await transactionModel.create({
      student: studentId,
      teacher: course.teacher,
      course: course._id,
      amount: 0,
      cardNumber: teacher.cardNumber,
      status: "success",
    });
    let enrollment = await enrollmentModel.create({
      course: id,
      student: studentId,
    });
    return res
      .status(200)
      .json({ message: "Subscription added successfully", enrollment });
  } else if (course.price > 0) {
    try {
      let { cardNumber } = req.body;
      if (cardNumber == null || cardNumber.length != 16) {
        return res.status(400).json({ message: "Invalid card number" });
      }
      let transaction = await transactionModel.create({
        student: studentId,
        teacher: course.teacher,
        course: course._id,
        amount: course.price,
        cardNumber,
        status: "success",
      });
      let enrollment = await enrollmentModel.create({
        course: id,
        student: studentId,
      });
      return res
        .status(200)
        .json({ message: "Subscription added successfully", transaction });
    } catch (err) {
      return res.status(400).json({ message: "you need to type card number" });
    }
  }
};

export const studentEnrolled = async (req, res) => {
  let studentId = req.user.id;
  let enrolled = await enrollmentModel.find({ student: studentId });
  if (enrolled.length === 0) {
    return res
      .status(400)
      .json({ message: "You are not enrolled in any course" });
  }
  return res.status(200).json({ enrolled });
};
