<?php

namespace backend\models;

use common\models\Role;

class Permission extends Role
{


    public function getDefaultRolesPermissions()
    {
        return [
            self::SUPERADMIN_ROLE => [
                'permissions' => [],
                'roles' => []
            ],
        ];
    }
}
