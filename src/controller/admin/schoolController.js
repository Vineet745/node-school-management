const { Op } = require("sequelize");
const { school, classes, school_classes } = require("../../models");
const bcrypt = require("bcrypt");

// Get School

exports.getSchoolTable = async (req, res) => {
  try {
    const data = await school.findAll({});
    res.render("admin/main/school/school.ejs", { data });
  } catch (error) {
    console.log("error", error);
  }
};

// Get Create School Form

exports.getAddSchool = async (req, res) => {
  try {
    return res.render("admin/main/addSchool/addSchool.ejs");
  } catch (error) {
    console.log("error", error);
  }
};

// Create School

exports.addSchool = async (req, res) => {
  try {
    await school.create(req.body);
    return res.redirect("/school/schoolTable");
  } catch (error) {
    console.log("error", error);
  }
};

// Edit School

exports.editSchool = async (req, res, next) => {
  try {
    const editSchool = await school.findOne({ where: { id: req.params.id } });
    return res.render("admin/main/editSchool/editSchool.ejs", {
      data: editSchool,
    });
  } catch (error) {
    next(error);
    console.log("error", error);
  }
};

// Update School

exports.updateSchool = async (req, res) => {
  const { name, address, phone, email } = req.body;
  try {
    await school.update(
      { name, address, phone, email },
      { where: { id: req.params.id } }
    );
    res.redirect("/school/schoolTable");
  } catch (error) {
    console.log("error", error);
  }
};

// Delete School

exports.deleteSchool = async (req, res) => {
  try {
    await school.destroy({ where: { id: req.params.id } });
    res.redirect("/school/schoolTable");
  } catch (error) {
    console.log("error", error);
  }
};

// search School

// assign School-class

exports.assignSchool = async (req, res) => {
  try {
    const schoolData = await school.findAll({});
    const classData = await classes.findAll({});
    res.render("admin/main/asign_school_classes/asign_school_classes.ejs", {
      classData,
      schoolData,
    });
  } catch (error) {
    console.log("error", error);
  }
};

// assign Update_classes

exports.createSchoolClass = async (req, res) => {
  try {
    const { class_id, school_id } = req.body;
    await school_classes.create({ class_id: class_id, school_id: school_id });
    res.redirect("/school/assign_school_classes");
  } catch (error) {
    console.log("error", error);
  }
};

// Get school_classes

exports.getSchoolAndClass = async (req, res) => {
  try {
    const data = await school.findAll({
      include: [{ model: classes }],
    });
    res.render("admin/main/school_classes/school_classes.ejs", { data: data });
    // res.send(data)
  } catch (error) {
    console.log("error", error);
  }
};

// Apply Search and Pagination

exports.getSearchAndPagination = async (req, res) => {
  try {
    const pageSize = 10;
    const page = req.query.page || 1;
    const data = await school.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${req.body.key}%` } },
          { address: { [Op.like]: `%${req.body.key}%` } },
          { email: { [Op.like]: `%${req.body.key}%` } },
        ],
      },
      offset: (page - 1) * pageSize,
      limit: pageSize
    });

    res.render("admin/main/school/school.ejs",{data});
  } catch (error) {
    console.log("error", error);
  }
};
