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
      const data: any = {};

      /**
       * Finding the number of total pages
       */
      const { count: totalItemsCount } = await model.findAndCountAll({ ...findAttributes });
      const numberOfPages = Math.floor((totalItemsCount + limit - 1) / limit);

      /**
       * Setting metadata
       */
      data.meta = {
        limit,
        start: startIndex,
        end: endIndex,
        total_items: totalItemsCount,
        total_pages: numberOfPages,
        current_page: page,
        previus_page: startIndex > 0 ? page - 1 : null,
        next_page: endIndex < totalItemsCount ? page + 1 : null,
      };

      /**
       * Searching the elements setting the limit
       */
      const modelRecord = await model.findAll({
        ...findAttributes,
        limit,
        offset: startIndex,
        subQuery: false,
      });

      /**
       * Setting all ready to send
       */
      data.results = modelRecord;

      return data;
    } catch (error) {
      this.logger.error(`🔴 getUsers error: %o`, error);
      throw error;
    }
  }
}
