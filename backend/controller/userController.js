require("dotenv").config();
const { StudentModel } = require("../model/StudentModel");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { GoogleSpreadsheet } = require("google-spreadsheet");

const { UserModel } = require("../model/UserModel");

// REGISTER
module.exports.register = async (req, res) => {
  try {
    console.log(req.body);

    const existingUser = await UserModel.findOne({
      email: req.body.email,
    });

    if (existingUser) {
      return res.status(400).json({
        error: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const newUser = new UserModel({
      username: req.body.username,
      email: req.body.email,
      password: hashedPassword,
    });

    await newUser.save();

    const token = jwt.sign(
      {
        email: newUser.email,
      },
      process.env.secret,
    );

    res.status(200).json({
      success: true,
      token,
      message: "Register Successful",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Internal server error",
    });
  }
};

// LOGIN WITH GOOGLE SHEET
module.exports.login = async (req, res) => {
  try {
    const { prn, name } = req.body;

    const user = await StudentModel.findOne({
      PRN: Number(prn),
      Name: { $regex: new RegExp("^" + name + "$", "i") },
    });
    console.log(user);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign(
      {
        prn,
        name,
      },
      process.env.secret,
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
