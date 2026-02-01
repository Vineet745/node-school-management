const { Model } = require("sequelize");
const { teacher,classes,teacher_class } = require("../../models");

exports.getTeacherTable = async (req, res) => {
  try {
    const data = await teacher.findAll({});
    return res.render("admin/main/teachers/teachers.ejs", { data });
  } catch (error) {
    console.log("error", error);
  }
};

exports.getAddTeacher = async (req, res) => {
  try {
    return res.render("admin/main/addTeacher/addTeacher.ejs");
  } catch (error) {
    console.log("error", error);
  }
};

// Create Teacher

exports.addTeacher = async (req, res) => {
  const { name, phone_number, email, address } = req.body;
  try {
    if (name && phone_number && email && address) {
      await teacher.create(req.body);
      res.redirect("/teachers/teacherTable");
    } else {
      res.status(400).send("All fields are required");
    }
  } catch (error) {
    console.log("error", error);
  }
};

// Get Edit Teacher Form

exports.editTeacher = async (req, res) => {
  try {
    const data = await teacher.findOne({ where: { id: req.params.id } });
    return res.render("admin/main/editTeacher/editTeacher.ejs", { data });
  } catch (error) {
    console.log("error", error);
  }
};

// Update Teacher

exports.updateTeacher = async (req, res) => {
  const { name, email, address, phone_number } = req.body;
  try {
     await teacher.update(
      { name, email, address, phone_number },
      { where: { id: req.params.id } }
    );
    res.redirect("/teachers/teacherTable")
  } catch (error) {
    console.log("error", error);
  }
};


// Delete Teacher

exports.deleteTeacher = async(req,res)=>{
  try {
    await teacher.destroy({where:{id:req.params.id}})
    res.redirect("/teachers/teacherTable")
  } catch (error) {
    console.log("error",error)
  }
}

exports.getAssignClass = async(req,res)=>{
  try {
    const classData = await classes.findAll({});
    const teacherData = await teacher.findAll({});
    res.render("admin/main/asign_teacher_classes/asign_teacher_classes.ejs",{classData,teacherData})
  } catch (error) {
    console.log("error",error)
  }
}

// Create Subject to teacher

exports.createAssignTeacher = async(req,res)=>{
  try {
   await teacher_class.create(req.body)
   res.redirect("/teachers/teacherTable")
  } catch (error) {
    console.log("error",error)
  }
}


// get Teacher Classes

exports.getTeacherClasses = async(req,res)=>{
    try {
      const data = await teacher.findAll({
        include:[
        {model:classes}
        ]
      })
      res.render("admin/main/teacher_classes/teacher_classes.ejs",{data:data})
    } catch (error) {
      console.log("error",error)
    }
}

