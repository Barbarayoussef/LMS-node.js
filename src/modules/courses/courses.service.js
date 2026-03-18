import { courseModel } from "../../models/course.model.js";
import { userModel } from "../../models/user.model.js";

export const createCourse = async (req, res) => {
  let { title, description, price, category } = req.body;
  let teacherId = req.user.id;
  let teacher = await userModel.findById(teacherId);
  if (!teacher) {
    return res.status(400).json({ message: "Teacher not found" });
  }
  let isFree = false;
  if (price == 0 || price == null) {
    isFree = true;
  }
  let course = await courseModel.create({
    title,
    description,
    price,
    category,
    teacher: teacherId,
    isFree,
  });
  return res
    .status(200)
    .json({ message: "Course created successfully", course });
};

export const getAllCourses = async (req, res) => {
  const query = {};

  if (req.query.q) {
    query.$or = [
      { title: { $regex: req.query.q, $options: "i" } },
      { description: { $regex: req.query.q, $options: "i" } },
    ];
  }

  if (req.query.category) {
    query.category = req.query.category;
  }

  if (
    req.query.isFree !== undefined &&
    req.query.isFree !== null &&
    req.query.isFree !== ""
  ) {
    if (req.query.isFree === "true") {
      query.isFree = true;
    } else if (req.query.isFree === "false") {
      query.isFree = false;
    }
  }

  if (req.query.page && req.query.limit) {
    let { page, limit } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const skip = (page - 1) * limit;
  }
  console.log(query);

  let courses = await courseModel.find(query);

  if (courses.length === 0) {
    return res.status(400).json({ message: "No courses found" });
  }
  return res.status(200).json({ message: "Courses found", courses });
};

export const getCourseById = async (req, res) => {
  let { id } = req.params;
  let course = await courseModel.findById(id);
  if (!course) {
    return res.status(400).json({ message: "Course not found" });
  }
  return res.status(200).json({ message: "Course found", course });
};

export const editCourse = async (req, res) => {
  let { courseId } = req.params;
  let teacherId = req.user.id;
  let course = await courseModel.findById(courseId);

  if (!course) {
    return res.status(400).json({ message: "Course not found" });
  }

  if (course.teacher.toString() != teacherId.toString()) {
    return res
      .status(400)
      .json({ message: "You are not authorized to edit this course" });
  }
  let { title, description, price, category } = req.body;
  let isFree = false;
  if (price == 0 || price == null) {
    isFree = true;
  }
  course.title = title || course.title;
  course.description = description || course.description;
  course.price = price || course.price;
  course.category = category || course.category;
  course.isFree = isFree || course.isFree;
  await course.save();
  return res
    .status(200)
    .json({ message: "Course edited successfully", course });
};

export const deleteCourse = async (req, res) => {
  let { courseId } = req.params;
  let teacherId = req.user.id;
  let course = await courseModel.findById(courseId);
  if (!course) {
    return res.status(400).json({ message: "Course not found" });
  }
  if (course.teacher.toString() != teacherId.toString()) {
    return res
      .status(400)
      .json({ message: "You are not authorized to delete this course" });
  }
  await courseModel.findByIdAndDelete(courseId);
  return res.status(200).json({ message: "Course deleted successfully" });
};

export const getMyCourses = async (req, res) => {
  console.log("hii");
  let teacherId = req.user.id;
  let courses = await courseModel.find({ teacher: teacherId });
  if (courses.length === 0) {
    return res.status(400).json({ message: "No courses found" });
  }
  return res.status(200).json({ message: "Courses found", courses });
};
