const { Op } = require("sequelize");
const { classes, subject, subject_class } = require("../../models");

// GetClassTable

exports.getClassTable = async (req, res) => {
  try {
    const data = await classes.findAll({})
    return res.render("admin/main/classes/classes.ejs",{data:data});
  } catch (error) {
    console.log("error", error);
  }
};

// Get Classes

exports.getAddClass = async (req, res) => {
  try {
    const schoolData = await school.findAll({});
    return res.render("admin/main/addClasses/addClasses.ejs", { schoolData });
  } catch (error) {
    console.log("error", error);
  }
};

//add classes

exports.createClass = async (req, res) => {
  const { name } = req.body;
  try {
   await classes.create({name});
    res.redirect("/classes/classesTable");
  } catch (error) {
    console.log("error", error);
  }
};

// get edit Class Table

exports.getEditClass = async(req,res)=>{
  try {
    const data = await classes.findOne({where:{id:req.params.id}})
    return res.render('admin/main/editClasses/editClasses.ejs',{data})
  } catch (error) {
    console.log("error",error)
  }
}

// Update class

exports.updateClass = async(req,res)=>{
  try {
      await classes.update(req.body,{where:{id:req.params.id}})
      res.redirect("/classes/classesTable")
  } catch (error) {
     console.log("error",error)
  }
}

// delete Classes

exports.deleteClass = async(req,res)=>{
  try {
    await classes.destroy({where:{id:req.params.id}})
    res.redirect("/classes/classesTable")
  } catch (error) {
     console.log("error",error)
  }
} 


// getAssign Subject

exports.getAssignSubject = async(req,res)=>{
  try {
    const classData = await classes.findAll({});
    const subjectData = await subject.findAll({});
    res.render("admin/main/asign_subject_classes/asign_subject_classes.ejs",{classData,subjectData})
  } catch (error) {
    console.log("error",error)
  }
}

// Create Subject to teacher

exports.createAssignTeacher = async(req,res)=>{
  try {
   await subject_class.create(req.body)
   res.redirect("/classes/classesTable")
  } catch (error) {
    console.log("error",error)
  }
}


// get subject_classes
exports.getClassesSubject = async(req,res)=>{
  try {
    const data = await classes.findAll({
      include:[
        {model:subject}
      ]
    })
    res.render("admin/main/subject_classes/subject_classes.ejs",{data:data})
  } catch (error) {
    console.log("error",error)
  }
}


// Apply Search and Pagination

exports.getSearchAndPagination = async (req, res) => {
  try {
    const pageSize = 10;
    const page = req.query.page || 1;
    const data = await classes.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${req.body.key}%` } },
        ],
      },
      offset: (page - 1) * pageSize,
      limit: pageSize
    });

    res.render("admin/main/classes/classes.ejs",{data});
  } catch (error) {
    console.log("error", error);
  }
};
