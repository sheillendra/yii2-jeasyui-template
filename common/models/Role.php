<?php

namespace common\models;

class Role extends User
{
    /**
     * role
     */
    const SUPERADMIN_ROLE = 'superadmin';
    const ADMIN_ROLE = 'admin';

    public function getRoleLevel($roleName = null)
    {
        $roleLevel = [];
        $roleLevel[self::SUPERADMIN_ROLE] = 1;
        $roleLevel[self::ADMIN_ROLE] = 10;

        if ($roleName) {
            return isset($roleLevel[$roleName]) ? $roleLevel[$roleName] : null;
        }
        return $roleLevel;
    }

}
