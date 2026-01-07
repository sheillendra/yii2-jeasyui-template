<?php

namespace backend\models;

use sheillendra\jeasyui\components\helpers\ArrayHelper;
use sheillendra\jeasyui\components\helpers\UserTrait;
use yii\web\IdentityInterface;

class User extends Permission implements IdentityInterface
{

    use UserTrait;

    const HR_MANAGER_ROLE           = 'hr_manager_role';
    const HR_ASSISTANCE_ROLE        = 'hr_assistance_role';
    const PAYROLL_SUPERVISOR_ROLE   = 'payroll_supervisor_role';
    const PAYROLL_OFFICER_ROLE      = 'payroll_officer_role';

    public function getDefaultRolesPermissions()
    {
        return ArrayHelper::merge(parent::getDefaultRolesPermissions(), [
            self::ADMIN_ROLE => [
                'permissions' => [],
                'roles' => []
            ],
            self::HR_MANAGER_ROLE => [
                'permissions' => [],
                'roles' => []
            ],
            self::PAYROLL_SUPERVISOR_ROLE => [
                'permissions' => [],
                'roles' => []
            ],
            self::SUPERADMIN_ROLE => [
                'roles' => [
                    self::ADMIN_ROLE,
                ],
            ]
        ]);
    }

    public function getRoleLevel($roleName = null)
    {
        $roleLevel = parent::getRoleLevel();
        $roleLevel[self::HR_MANAGER_ROLE] = 20;
        $roleLevel[self::HR_ASSISTANCE_ROLE] = 40;
        $roleLevel[self::PAYROLL_SUPERVISOR_ROLE] = 40;
        $roleLevel[self::PAYROLL_OFFICER_ROLE] = 50;

        if ($roleName) {
            return isset($roleLevel[$roleName]) ? $roleLevel[$roleName] : null;
        }
        return $roleLevel;
    }

    const SCENARIO_UPDATE = 'user_scenario_update';

    public function scenarios()
    {
        return array_merge(parent::scenarios(), [
            self::SCENARIO_UPDATE => [
                'status',
            ],
        ]);
    }

    public function formName()
    {
        return '';
    }
}
