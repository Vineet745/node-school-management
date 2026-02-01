const { Op } = require("sequelize");
const { student, classes, school } = require("../../models");

exports.getStudentTable = async (req, res) => {
  try {
    const data = await student.findAll({})
    return res.render("admin/main/students/students.ejs",{data:data});
  } catch (error) {
    console.log("error", error);
  }
};

exports.getAddStudent = async (req, res) => {
  try {
    const classData = await classes.findAll({});
    const schoolData = await school.findAll({});
    return res.render("admin/main/addStudent/addStudent.ejs", {
      classData: classData,
      schoolData: schoolData,
    });
  } catch (error) {
    console.log("error", error);
  }
};

// create Student

exports.createStudent = async (req, res) => {
  try {
    await student.create(req.body);
    res.redirect("/students/addStudent");
  } catch (error) {
    console.log("Error", error);
  }
};


//  Edit School

exports.editStudent = async(req,res,next)=>{
  try {
    const editStudent = await student.findOne({where:{id:req.params.id}})
    return res.render("admin/main/editStudent/editStudent.ejs",{data:editStudent})
  } catch (error) {
    next(error)
    console.log("error",error)
  }
}


// Update Student

exports.updateStudent = async(req,res,next)=>{
  const {first_name,last_name,address,email,phone_number} = req.body;
  try {
     await student.update({first_name,last_name,address,email,phone_number},{where:{id:req.params.id}})
  } catch (error) {
    console.log("error",error)  
  }
}


// Delete Student

exports.deleteStudent = async(req,res)=>{
  try {
    await student.destroy({where:{id:req.params.id}})
    return res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.log("error",err)
  }
}


// search and pagination

exports.getSearchAndPagination = async (req, res) => {
  try {
    const pageSize = 10;
    const page = req.query.page || 1;
    const data = await student.findAll({
      where: {
        [Op.or]: [
          { first_name: { [Op.like]: `%${req.body.key}%` } },
          { last_name: { [Op.like]: `%${req.body.key}%` } },
          { address: { [Op.like]: `%${req.body.key}%` } },
          { email: { [Op.like]: `%${req.body.key}%` } },
          { phone_number: { [Op.like]: `%${req.body.key}%` } },
        ],
      },
      offset: (page - 1) * pageSize,
      limit: pageSize
    });

    res.render("admin/main/students/students.ejs",{data});
  } catch (error) {
    console.log("error", error);
  }
};