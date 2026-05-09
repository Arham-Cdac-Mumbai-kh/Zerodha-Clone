const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema(
  {
    PRN: Number,
    Name: String,
  },
  {
    versionKey: false,
  },
);

const StudentModel = mongoose.model("LoginStu", StudentSchema, "LoginStu");

module.exports = { StudentModel };
