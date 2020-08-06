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
   * CREATE CATEGORY
   */
  route.post(
    '/categories',
    validate.createCategory(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/categories endpoint with POST Method');
      try {
        const categoryDTO = req.body;

        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.createCategory(categoryDTO);

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * UPDATE CATEGORY
   */
  route.put(
    '/categories/:category_id',
    validate.updateCategory(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/categories/:id endpoint with PUT Method');
      try {
        const { category_id } = req.params;
        const categoryDTO = req.body;
        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.updateCategory(parseInt(category_id), categoryDTO);

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE CATEGORY
   */
  route.delete(
    '/categories/:category_id',
    validate.deleteCategory(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/categories/:id endpoint with DELETE Method');
      try {
        const { category_id } = req.params;
        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.deleteCategory(parseInt(category_id));

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET CATEGORY
   */
  route.get(
    '/categories/:category_id',
    validate.getCategory(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/categories/:id endpoint with GET Method');
      try {
        const { category_id } = req.params;
        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.getCategory(parseInt(category_id));

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET CATEGORIES
   */
  route.get('/categories', passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/course-managment/courses/categories endpoint with GET Method');
    try {
      const courseServiceInstance = Container.get(CourseService);

      const serviceResponse = await courseServiceInstance.getCategories();

      res.status(200).json(serviceResponse);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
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
  route.get('', validate.getCourses(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/course-managment/courses endpoint with GET Method');
    try {
      const {
        order,
        order_by,
        page,
        limit,
        filter,
        category_id,
        instructor_id,
        published,
        date_in,
        date_out,
      } = req.query;

      const courseServiceInstance = Container.get(CourseService);

      const coursesRecord = await courseServiceInstance.getCourses({
        order: order as string,
        order_by: order_by as string,
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        filter: filter as string,
        category_id: parseInt(category_id as string),
        instructor_id: parseInt(instructor_id as string),
        published: parseInt(published as string),
        date_in: new Date(date_in as string),
        date_out: new Date(date_out as string),
      });

      res.status(200).json(coursesRecord);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * GET COURSES ARCHIVED
   */
  route.get(
    '/archived',
    validate.getCoursesArchived(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/archived endpoint with GET Method');
      try {
        const { order, order_by, page, limit } = req.query;

        const courseServiceInstance = Container.get(CourseService);

        const coursesRecord = await courseServiceInstance.getCoursesArchived({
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
    },
  );
  /**
   * RESTORE ARCHIVED COURSE
   */
  route.post(
    '/archived/:course_id/restore-course',
    validate.restoreArchivedCourse(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug(
        '🔵 Calling /api/course-managment/courses/archived/:course_id/restore-course endpoint with POST Method',
      );
      try {
        const { course_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const coursesRecord = await courseServiceInstance.restoreArchivedCourse(parseInt(course_id));

        res.status(200).json(coursesRecord);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * SEARCH COURSE
   */
  route.get(
    '/search',
    validate.searchCourse(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/search endpoint with GET Method');
      try {
        const { q, search_limit, search_by } = req.query;
        const searchBy: Array<string> = (search_by as string).split(',');

        const courseServiceInstance = Container.get(CourseService);

        const searchResult = await courseServiceInstance.searchCourse(
          q as string,
          parseInt(search_limit as string),
          searchBy,
        );

        res.status(200).json(searchResult);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * UPDATE COURSE
   */
  route.put(
    '/:course_id',
    validate.updateCourse(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id} endpoint with PUT Method');
      try {
        const courseData = req.body;
        const { course_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const courseDTO = courseData.course;

        /**
         * Updating course basic information
         */
        const updateResponse = await courseServiceInstance.updateCourse(parseInt(course_id), courseDTO);

        res.status(200).json(updateResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE COURSE
   */
  route.delete(
    '/:course_id',
    validate.deleteCourse(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id} endpoint with DELETE Method');
      try {
        const { course_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        /**
         * Deleting course
         */
        const deleteResponse = await courseServiceInstance.deleteCourse(parseInt(course_id));

        res.status(200).json(deleteResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * CREATE COURSE LEARNING GOAL
   */
  route.post(
    '/:course_id/learning-goals',
    validate.createCourseLearningGoal(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id}/learning-goals endpoint with POST Method');
      try {
        const { goal } = req.body;
        const { course_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.createLearningGoal(parseInt(course_id), goal);

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET COURSE LEARNING GOALS
   */
  route.get(
    '/:course_id/learning-goals',
    validate.getCourseLearningGoals(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id}/learning-goals endpoint with GET Method');
      try {
        const { course_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.getLearningGoals(parseInt(course_id));

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * ASIGN COURSE CATEGORY
   */
  route.post(
    '/:course_id/categories',
    validate.assignCourseCategory(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id}/category endpoint with POST Method');
      try {
        const { category_id } = req.body;
        const { course_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.assignCourseCategory(
          parseInt(course_id),
          parseInt(category_id),
        );

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * ASIGN COURSE CATEGORY
   */
  route.delete(
    '/:course_id/categories/:category_id',
    validate.unassignCourseCategory(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id}/category/{id} endpoint with DELETE Method');
      try {
        const { course_id, category_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.unassignCourseCategory(
          parseInt(course_id),
          parseInt(category_id),
        );

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE COURSE LEARNING GOAL
   */
  route.delete(
    '/:course_id/learning-goals/:learning_goal_id',
    validate.deleteCourseLearningGoal(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id}/learning-goals endpoint with DELETE Method');
      try {
        const { course_id, learning_goal_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.deleteLearningGoal(
          parseInt(course_id),
          parseInt(learning_goal_id),
        );

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * CREATE COURSE REQUIRED SKILL
   */
  route.post(
    '/:course_id/required-skills',
    validate.createCourseRequiredSkill(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id}/required-skills endpoint with POST Method');
      try {
        const { requirement } = req.body;
        const { course_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.createRequiredSkill(parseInt(course_id), requirement);

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET COURSE REQUIRED SKILLS
   */
  route.get(
    '/:course_id/required-skills',
    validate.getCourseRequiredSkills(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id}/required-skills endpoint with GET Method');
      try {
        const { course_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.getRequiredSkills(parseInt(course_id));

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE COURSE REQUIRED SKILL
   */
  route.delete(
    '/:course_id/required-skills/:required_skill_id',
    validate.deleteCourseRequiredSkill(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/course-managment/courses/{id}/required-skills/{id} endpoint with DELETE Method');
      try {
        const { course_id, required_skill_id } = req.params;

        const courseServiceInstance = Container.get(CourseService);

        const serviceResponse = await courseServiceInstance.deleteRequiredSkill(
          parseInt(course_id),
          parseInt(required_skill_id),
        );

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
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
