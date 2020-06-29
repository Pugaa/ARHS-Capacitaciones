import { Service, Inject } from 'typedi';
import { Logger } from 'winston';

interface IPaginated {
  model: any;
  page: number;
  limit: number;
  findAttributes: any;
  totalItems?: number | null | undefined;
  justMeta?: boolean | null | undefined;
}

@Service()
export default class UtilsService {
  constructor(@Inject('logger') private logger: Logger) {}

  public async paginatedResults(pagination: IPaginated) {
    try {
      const startIndex = (pagination.page - 1) * pagination.limit;
      const endIndex = pagination.page * pagination.limit;
      const data: any = {};

      /**
       * Finding the number of total pages
       */
      let totalItemsCount;
      let numberOfPages;
      if (pagination.totalItems) {
        totalItemsCount = pagination.totalItems;
        numberOfPages = Math.floor((pagination.totalItems + pagination.limit - 1) / pagination.limit);
      } else {
        const { count: totalItms } = await pagination.model.findAndCountAll({ ...pagination.findAttributes });
        totalItemsCount = totalItms;
        numberOfPages = Math.floor((totalItemsCount + pagination.limit - 1) / pagination.limit);
      }

      /**
       * Setting metadata
       */
      data.meta = {
        limit: pagination.limit,
        start: startIndex,
        end: endIndex,
        total_items: totalItemsCount,
        total_pages: numberOfPages,
        current_page: pagination.page,
        previus_page: startIndex > 0 ? pagination.page - 1 : null,
        next_page: endIndex < totalItemsCount ? pagination.page + 1 : null,
      };

      if (pagination.justMeta) {
        return data;
      }
      /**
       * Searching the elements setting the limit
       */
      const modelRecord = await pagination.model.findAll({
        ...pagination.findAttributes,
        limit: pagination.limit,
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
