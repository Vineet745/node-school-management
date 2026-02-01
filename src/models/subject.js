'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class subject extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsToMany(models.teacher, {through:"teacher_subjects",foreignKey:"subject_id"})
      this.belongsToMany(models.classes,{through: "subject_class",foreignKey:"subject_id"})

    }
  }
  subject.init({
    name: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'subject',
  });
  return subject;
};