import { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import { RoleStatic, PermissionStatic, RolePermissionStatic } from '../interfaces/IRolePermission';

@Service()
export default class RolePermissionService {
  constructor(
    @Inject('logger') private logger: Logger,
    @Inject('roleModel') private roleModel: RoleStatic,
    @Inject('permissionModel') private permissionModel: PermissionStatic,
    @Inject('rolePermissionModel') private rolePermissionModel: RolePermissionStatic,
  ) {}
  public async getRoleAndPermissions(roleId: number): Promise<any> {
    try {
      /**
       * Searching the role and permisses information
       */
      const roleAndPermissionOfUser = await this.roleModel.findOne({
        where: { id: roleId },
        attributes: ['id', 'name'],
        include: [
          {
            association: 'permissions',
            attributes: ['id', 'name'],
            through: {
              attributes: [],
            },
          },
        ],
      });

      return roleAndPermissionOfUser;
    } catch (error) {
      this.logger.error('🔴 roleAndPermissionOfUser Error: %o', error);
    }
  }
}
