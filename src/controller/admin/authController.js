const { admin } = require("../../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.getAdminLoginPage = async (req, res) => {
  try {
    return res.render("admin/main/auth/login.ejs");
  } catch (error) {
    console.log("error", error);
  }
};


exports.login = async (req, res) => {
  try {
    const existingUser = await admin.findOne({
      where: { email: req.body.email },
    });

    if (!existingUser) {
        throw new error("Admin not found");
    }
    const result = await bcrypt.compare(req.body.password, existingUser.password);
      if (result) {
        let token = jwt.sign(
          { id: existingUser.id, email: existingUser.email },
          process.env.SECRET,
          { expiresIn: "365d" }
        );
        await admin.update({token},{where:{id:existingUser.id}});
        res.cookie("dd-token",token,{ maxAge: 1000 * 60 * 60 * 24 * 365 })
        return res.redirect("/admin/dashboard")
      }
  } catch (error) {
    console.log("error", error);
  }
};

exports.getDashboardPage = async (req, res) => {
    try {
      return res.render("admin/main/dashboard/dashboard.ejs");
    } catch (error) {
      console.log("error", error);
    }
  };
