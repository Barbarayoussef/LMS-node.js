import multer from "multer";
import fs from "fs";
import path from "path";

const createFolder = (folder) => {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
  }
};

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let folder = "";
    try {
      if (
        file.mimetype.startsWith("video/mp4" || "video/webm" || "video/mkv")
      ) {
        folder = "./uploads/video";
      } else if (file.mimetype === "application/pdf") {
        folder = "./uploads/pdfs";
      } else {
        cb(new Error("Invalid file type"), false);
      }
      createFolder(folder);
      cb(null, folder);
    } catch (error) {
      cb(error, false);
    }
  },
  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() + "-" + file.originalname + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "video/mp4",
    "video/webm",
    "video/mkv",
    "application/pdf",
  ];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error("Invalid file type. Only MP4, WebM, MKV and PDF are allowed"),
      false,
    );
  }
};

export const uploadFile = multer({
  storage,
  fileFilter,
});
