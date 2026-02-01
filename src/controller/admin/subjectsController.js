const {subject,teacher,teacher_subject} = require("../../models")


// Get subject Table

exports.getSubjectTable = async(req,res)=>{
    try {
      const data = await subject.findAll({})
        return res.render("admin/main/subjects/subjects.ejs",{data})
    } catch (error) {
        console.log("error",error)
    }
    }

// Get add table

    exports.getAddSubject = async (req, res) => {
        try {
          return res.render("admin/main/addSubject/addSubject.ejs");
        } catch (error) {
          console.log("error", error);
        }
      };


 // Create Subject 

    exports.createSubject = async(req,res)=>{
      const {name} = req.body
      try {
        if(name){
          await subject.create(req.body)
          res.redirect("/subjects/subjectTable")
        }else{
          res.status(400).send("All fields are required");
        }
      } catch (error) {
         console.log("error",error)
      }
    }  

// get edit table

exports.getEditSubject = async(req,res)=>{
  try {
    const data = await subject.findOne({where:{id:req.params.id}})
    res.render('admin/main/editSubject/editSubject.ejs',{data})
  } catch (error) {
     console.log("error",error)
  }
}

// update Subject

exports.updateSubject = async(req,res)=>{
  const {name} = req.body
  try {
     await subject.update({name},{where:{id:req.params.id}})
    res.redirect("/subjects/subjectTable")
  } catch (error) {
      console.log("error",error)
  }
}

// Delete Subject


exports.deleteSubject =  async(req,res)=>{
  try {
    await subject.destroy({where:{id:req.params.id}})
    res.redirect("/subjects/subjectTable")
  } catch (error) {
      console.log("error",error)
  }
}

exports.getAssignTeacher = async(req,res)=>{
  try {
    const subjectData = await subject.findAll({});
    const teacherData = await teacher.findAll({});
    res.render("admin/main/asign_teacher_subject/asign_teacher_subject.ejs",{subjectData,teacherData})
  } catch (error) {
    console.log("error",error)
  }
}

// Create Subject to teacher

exports.createAssignTeacher = async(req,res)=>{
  try {
   await teacher_subject.create(req.body)
   res.redirect("/subjects/subjectTable")
  } catch (error) {
    console.log("error",error)
  }
}

// Get Teacher and Subject

exports.getTeacherSubject = async(req,res)=>{
  try {
     const data =  await teacher.findAll({
        include:[
          {model:subject}
        ]
      })
       res.render("admin/main/teacher_subject/teacher_subject.ejs",{data:data})

      // res.send(data)
  } catch (error) {
    console.log("error",error)
  }
}