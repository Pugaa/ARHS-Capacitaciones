import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import CourseService from '../../services/course';
import validate from '../validations/course';
import passport from 'passport';
import { ICourseDTO } from '../../interfaces/ICourse';

const route = Router();

export default (app: Router) => {
  app.use('/course-managment/courses', route);

  /**
   * SEND INSTRUCTOR REQUEST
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
};
