import expressLoader from './express';
import dependencyInjectorLoader from './dependencyInjector';
import passportLoader from './passport';
import databaseLoader from './database';
import dbRelationshipsLoader from './dbRelationships';
import express from 'express';
import passport from 'passport';
import Logger from './logger';

export default async ({ expressApp }: { expressApp: express.Application }) => {
  const DBconnection = await databaseLoader.initConnection();
  Logger.info('🟢 database loaded', DBconnection);

  await expressLoader({ app: expressApp });
  Logger.info('🟢 Express loaded');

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

  await dependencyInjectorLoader({
    dbConnection: DBconnection,
    models: [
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
    ],
  });
  Logger.info('🟢 dependency injector loaded');

  await dbRelationshipsLoader();
  Logger.info('🟢 DB Relationships loaded');

  await passportLoader(passport);
  Logger.info('🟢 passport loaded');
};
