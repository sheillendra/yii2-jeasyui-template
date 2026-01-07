<?php

namespace Helper;

use Yii;

class MigrateHelper extends \Codeception\Module
{
    public function runMigrate()
    {
        Yii::$app->runAction('migrate/up', ['interactive' => false]);
    }

    public function runMigrateDownAll()
    {
        Yii::$app->runAction('migrate/down all', ['interactive' => false]);
    }
}
