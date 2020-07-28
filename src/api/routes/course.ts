import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import CourseService from '../../services/course';
import validate from '../validations/course';
import passport from 'passport';
import middleware from '../middlewares';
import config from '../../config';

const route = Router();

export default (app: Router) => {
  app.use('/course-managment/courses', route);

  /**
   * CREATE COURSE BASIC INFORMATION
   */
  route.post('', validate.createCourse(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/course-managment/courses endpoint with POST Method');
    try {
      const courseData = req.body;

      const courseServiceInstance = Container.get(CourseService);

      const courseDTO = courseData.course;
      const learningGoals = courseData.learning_goals;
      const requiredSkills = courseData.required_skills;
      const categoryIds = courseData.categories;

      /**
       * Creating course basic information
       */
      const { newCourseId } = await courseServiceInstance.createCourse(courseDTO);
      /**
       * Creating the learning goals
       */
      await courseServiceInstance.createLearningGoals(newCourseId, learningGoals);
      /**
       * Creating the course requirements
       */
      await courseServiceInstance.createRequiredSkills(newCourseId, requiredSkills);
      /**
       * Relating the categories with the course
       */
      await courseServiceInstance.relateCourseCategories(newCourseId, categoryIds);

      res.status(200).json({ message: 'course created successfully' });
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * UPLOAD COURSE THUMBNAIL
   */
  route.post(
    '/upload-thumbnail',
    passport.authenticate('jwt', { session: false }),
    middleware.uploadFile.CourseThumbnail,
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      try {
        const localFilePath: string = req.file.path;
        const path = localFilePath.match(/(\/public.*)/i);
        if (path) {
          const filePath = config.hostName + ':' + config.port + path[0];
          res.status(200).json({ path: filePath, message: 'image uploaded successfully' });
        }
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET COURSES
   */
  route.get('', validate.createCourse(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/course-managment/courses endpoint with GET Method');
    try {
      const { order, order_by, page, limit } = req.query;

      const courseServiceInstance = Container.get(CourseService);

      const coursesRecord = await courseServiceInstance.getCourses({
        order: order as string,
        order_by: order_by as string,
        page: parseInt(page as string),
        limit: parseInt(limit as string),
      });

      res.status(200).json(coursesRecord);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * GET COURSE
   */
  route.get(
    '/:course_id',
    validate.getCourse(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id} endpoint with GET Method');
      try {
        const { course_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const coursesRecord = await courseServiceInstance.getCourse(parseInt(course_id));

        res.status(200).json(coursesRecord);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
};
