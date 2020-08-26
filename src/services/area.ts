import Container, { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import UtilsService from './utils';
import { IAreaDTO, AreaStatic } from '../interfaces/IArea';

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
      const areaUID = this.utilsServiceInstance.createUID(areaDTO.title, 'ARE', recordID);
      const updated = Boolean(await this.areaModel.update({ uid: areaUID }, { where: { id: recordID } }));
      if (!updated) throw new Error('cannot create area');

      return { ...areaRecord };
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
}
