<?php

use yii\db\Migration;
use backend\models\User;

/**
 * Class m240724_105330_create_user_account
 */
class m240724_105330_create_user_account extends Migration
{
    /**
     * @throws yii\base\InvalidConfigException
     * @return yii\rbac\DbManager
     */
    protected function getAuthManager() {
        $authManager = Yii::$app->getAuthManager();
        if (!$authManager instanceof yii\rbac\DbManager) {
            throw new yii\base\InvalidConfigException('You should configure "authManager" component to use database before executing this migration.');
        }

        return $authManager;
    }

    /**
     * {@inheritdoc}
     */
    public function safeUp()
    {
        $authManager = $this->getAuthManager();

        $user = new User();

        $role = $authManager->createRole(User::SUPERADMIN_ROLE);
        $authManager->add($role);
        
        $user->username = 'superadmin';
        $user->email = 'superadmin@example.com';
        $user->setPassword('324954');
        $user->status = User::STATUS_ACTIVE;
        $user->created_at = time();
        $user->updated_at = time();
        $user->generateAuthKey();
        $user->save();

        $authManager->assign($role, $user->id);
        
    }

    /**
     * {@inheritdoc}
     */
    public function safeDown()
    {
        $authManager = $this->getAuthManager();
        $authManager->removeAllRoles();
        $authManager->removeAllPermissions();

        $this->truncateTable('{{%user}}');
    }

    /*
    // Use up()/down() to run migration code without a transaction.
    public function up()
    {

    }

    public function down()
    {
        echo "m240724_105330_create_user_account cannot be reverted.\n";

        return false;
    }
    */
}
