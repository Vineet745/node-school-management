'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class classes extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsToMany(models.school,{through: "school_classes",foreignKey:"class_id"})
      this.belongsToMany(models.teacher,{through: "teacher_class",foreignKey:"class_id"})
      this.belongsToMany(models.subject,{through: "subject_class",foreignKey:"class_id"})

    }
  }
  classes.init({
    name: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'classes',
  });
  return classes;
};