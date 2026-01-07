<?php

declare(strict_types=1);


namespace backend\tests\Acceptance;

use backend\tests\AcceptanceTester;

final class _001UserCest
{
    public function _before(AcceptanceTester $I): void
    {
        exec('php yii migrate/down all --interactive=0');
        exec('php yii migrate --interactive=0');
        $I->loginAs('superadmin', '324954');
    }

    public function tryToTest(AcceptanceTester $I): void
    {
        $nav = $I->getNavigation('nav-user');
        $navDomId = '#' . $nav['domId'];
        try {
            $I->click($navDomId);
        } catch (\Exception $e) {
            $I->click('#toggle-sidebar');
            $I->waitForElementVisible($navDomId, 2);
            $I->click($navDomId);
        }
        $I->newButton();
        // Write your tests here. All `public` methods will be executed as tests.
    }

    public function newButton(AcceptanceTester $I): void
    {
        try {
            $I->waitForElementVisible('#user-tb-new', 10);
        } catch (\Exception $e) {
            $I->click('#toggle-sidebar');
            $I->waitForElementVisible('#user-tb-new', 10);
        }
    }
}
