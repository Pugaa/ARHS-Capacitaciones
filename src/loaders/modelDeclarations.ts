/**
 * DB Models
 */
const userModel = {
  name: 'userModel',
  model: require('../models/user').default,
};
const folderModel = {
  name: 'folderModel',
  model: require('../models/folder').default,
};
const groupModel = {
  name: 'groupModel',
  model: require('../models/group').default,
};
const userGroupModel = {
  name: 'userGroupModel',
  model: require('../models/userGroup').default,
};
const roleModel = {
  name: 'roleModel',
  model: require('../models/role').default,
};
const permissionModel = {
  name: 'permissionModel',
  model: require('../models/permission').default,
};
const rolePermissionModel = {
  name: 'rolePermissionModel',
  model: require('../models/rolePermission').default,
};
const instructorModel = {
  name: 'instructorModel',
  model: require('../models/instructor').default,
};
const skillModel = {
  name: 'skillModel',
  model: require('../models/skill').default,
};
const instructorRequestModel = {
  name: 'instructorRequestModel',
  model: require('../models/instructorRequest').default,
};
const courseModel = {
  name: 'courseModel',
  model: require('../models/course').default,
};
const learningGoalModel = {
  name: 'learningGoalModel',
  model: require('../models/learningGoal').default,
};
const requiredSkillModel = {
  name: 'requiredSkillModel',
  model: require('../models/requiredSkill').default,
};
const categoryModel = {
  name: 'categoryModel',
  model: require('../models/category').default,
};
const courseCategoryModel = {
  name: 'courseCategoryModel',
  model: require('../models/courseCategory').default,
};
const jobTitleModel = {
  name: 'jobTitleModel',
  model: require('../models/jobTitle').default,
};
const jobCompetenceModel = {
  name: 'jobCompetenceModel',
  model: require('../models/jobCompetence').default,
};
const jobTitleJobCompetenceModel = {
  name: 'jobTitleJobCompetenceModel',
  model: require('../models/jobTitleJobCompetence').default,
};
const areaModel = {
  name: 'areaModel',
  model: require('../models/area').default,
};

export default [
  userModel,
  folderModel,
  groupModel,
  userGroupModel,
  roleModel,
  permissionModel,
  rolePermissionModel,
  instructorModel,
  skillModel,
  instructorRequestModel,
  courseModel,
  learningGoalModel,
  requiredSkillModel,
  categoryModel,
  courseCategoryModel,
  jobTitleModel,
  jobCompetenceModel,
  jobTitleJobCompetenceModel,
  areaModel,
];
