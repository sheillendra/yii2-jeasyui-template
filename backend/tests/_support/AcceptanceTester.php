<?php

declare(strict_types=1);

namespace backend\tests;

/**
 * Inherited Methods
 * @method void wantTo($text)
 * @method void wantToTest($text)
 * @method void execute($callable)
 * @method void expectTo($prediction)
 * @method void expect($prediction)
 * @method void amGoingTo($argumentation)
 * @method void am($role)
 * @method void lookForwardTo($achieveValue)
 * @method void comment($description)
 * @method void pause($vars = [])
 *
 * @SuppressWarnings(PHPMD)
 */
class AcceptanceTester extends \Codeception\Actor
{
    use _generated\AcceptanceTesterActions;

    /**
     * Define custom actions here
     */

    public function loginAs($username, $password)
    {
        $I = $this;
        //$I->maximizeWindow();
        $I->amOnPage('site/login');
        try {
            $I->see('Login');
            $I->waitForElement('#_easyui_textbox_input1', 5);
            $I->click('#login-btn-ok');
            $I->see('This field is required.');
            $I->fillField('#_easyui_textbox_input1', $username);
            $I->fillField('#_easyui_textbox_input2', $password);
            $I->click('#login-btn-ok');
            $I->see('Please wait ...');
            $I->waitForElementNotVisible('#main-mask', 10);
        } catch (\Exception $e) {
            $I->see($username);
            $I->comment('Sudah Login');
        }
    }

    public function getNavigation($id)
    {
        $I = $this;
        try {
            return $I->executeJS(<<<JS
                return yii.easyui.navigation.tree('find', 'nav-user');
JS);
        } catch (\Exception $e) {
            return $I->executeJS(<<<JS
                return yii.easyui.navigation.accordion('find', 'nav-user');
JS);
        }
    }
}
