import Container, { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import UtilsService from './utils';
import { IAreaDTO, AreaStatic } from '../interfaces/IArea';
import { ISearchParams } from '../types/apiRest';
import { Op } from 'sequelize';

@Service()
export default class AreaService {
  constructor(
    @Inject('areaModel') private areaModel: AreaStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}
  /**
   * Create area
   */
  public async createArea(areaDTO: IAreaDTO): Promise<any> {
    try {
      const { dataValues: areaRecord } = await this.areaModel.create({ ...areaDTO });
      const recordID = areaRecord.id;
      const areaUID = this.utilsServiceInstance.createUID(areaDTO.title as string, 'ARE', recordID);
      const updated = Boolean(await this.areaModel.update({ uid: areaUID }, { where: { id: recordID } }));
      if (!updated) throw new Error('cannot create area');

      const { dataValues: areaCreatedRecord } = await this.areaModel.findByPk(recordID);
      return { ...areaCreatedRecord };
    } catch (error) {
      this.logger.error(`🔴 createArea error: %o`, error);
      throw error;
    }
  }
  /**
   * Get areas
   */
  public async getAreas(): Promise<any> {
    try {
      const areaRecords = await this.areaModel.findAll({
        attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
        order: [['title', 'ASC']],
      });

      return [...areaRecords];
    } catch (error) {
      this.logger.error(`🔴 getAreas error: %o`, error);
      throw error;
    }
  }
  /**
   * Get area
   */
  public async getArea(areaID: number): Promise<any> {
    try {
      const areaRecords = await this.areaModel.findOne({
        attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
        where: { id: areaID },
      });

      if (!areaRecords) throw new Error('area not found');

      return areaRecords;
    } catch (error) {
      this.logger.error(`🔴 getArea error: %o`, error);
      throw error;
    }
  }
  /**
   * Update area
   */
  public async updateArea(areaID: number, areaDTO: IAreaDTO): Promise<any> {
    try {
      const areaUpdated = await this.areaModel.update({ ...areaDTO }, { where: { id: areaID } });

      if (!areaUpdated) throw new Error('area cannot be updated');
      return 'area updated';
    } catch (error) {
      this.logger.error(`🔴 updateArea error: %o`, error);
      throw error;
    }
  }
  /**
   * Delete area
   */
  public async deleteArea(areaID: number): Promise<any> {
    try {
      const wasDeleted = Boolean(
        await this.areaModel.destroy({
          where: { id: areaID },
        }),
      );

      if (!wasDeleted) throw new Error('area cannot be deleted');

      return 'area deleted';
    } catch (error) {
      this.logger.error(`🔴 deleteArea error: %o`, error);
      throw error;
    }
  }
  /**
   * Search Job titles
   */
  public async searchAreas(payload: ISearchParams): Promise<any> {
    try {
      const jobTitlesRecord = await this.areaModel.findAll({
        attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
        where: {
          [Op.and]: [
            {
              [Op.or]: payload.search_by.map((el: any) => {
                return {
                  [el]: {
                    [Op.like]: `%${payload.q}%`,
                  },
                };
              }),
            },
          ],
        },
        limit: payload.search_limit,
      });
      return [...jobTitlesRecord];
    } catch (error) {
      this.logger.error(`🔴 searchAreas error: %o`, error);
      throw error;
    }
  }
}
