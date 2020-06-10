import { Service, Inject } from 'typedi';
import { Logger } from 'winston';

@Service()
export default class UtilsService {
  constructor(@Inject('logger') private logger: Logger) {}

  public async paginatedResults({
    model,
    page,
    limit,
    findAttributes,
  }: {
    model: any;
    page: number;
    limit: number;
    findAttributes: any;
  }) {
    try {
      const startIndex = (page - 1) * limit;
      const endIndex = page * limit;
      let data = {};

      const { count: totalElements } = await model.findAndCountAll();

      if (endIndex < totalElements) {
        data = {
          ...data,
          next: {
            page: page + 1,
            limit,
          },
        };
      }

      if (startIndex > 0) {
        data = {
          ...data,
          previous: {
            page: page - 1,
            limit,
          },
        };
      }

      const modelRecord = await model.findAll({
        offset: startIndex,
        limit: endIndex,
        subQuery: false,
        ...findAttributes,
      });

      data = {
        ...data,
        results: modelRecord,
      };
      console.log('🌀', totalElements);
      return data;
    } catch (error) {
      this.logger.error(`🔴 getUsers error: %o`, error);
      throw error;
    }
  }
}
