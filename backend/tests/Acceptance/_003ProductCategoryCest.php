<?php

declare(strict_types=1);


namespace backend\tests\Acceptance;

use backend\models\ProductCategory;
use backend\tests\AcceptanceTester;

final class _003ProductCategoryCest
{
    public function _before(AcceptanceTester $I): void
    {
        $I->loginAs('superadmin', '324954');
    }

    public function tryToTest(AcceptanceTester $I): void
    {
        $model = new ProductCategory();
        $easyuiAttributes = $model->getEasyuiAttributes();

        try {
            $I->click('#navigation_easyui_tree_14');
        } catch (\Exception $e) {
            $I->click('#toggle-sidebar');
            $I->waitForElementVisible('#navigation_easyui_tree_14', 10);
            $I->click('#navigation_easyui_tree_14');
        }

        $I->waitForElementNotVisible('#product-category-index', 10);
        $I->amOnPage('product-category');
        $I->waitForElementNotVisible('#product-category-index', 10);

        // $I->see($easyuiAttributes['_']['title']);
    }
}
