<?php

use backend\models\Location;
use backend\models\PaymentMethod;
use backend\models\StockAdjustmentReason;
use backend\themes\jeasyui\assets\CashierAsset;
use yii\helpers\Html;
use sheillendra\jeasyui\components\helpers\Regex;
use yii\helpers\Json;

/* @var $this \yii\web\View */
/* @var $content string */
/* @var $mechine \backend\models\CashierMechine */

CashierAsset::register($this);

$this->render('@app/views/layouts/_init_logged');
?>
<?php $this->beginPage() ?>
<!DOCTYPE html>
<html lang="<?= Yii::$app->language ?>">

<head>
    <meta charset="<?= Yii::$app->charset ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1, user-scalable=no, viewport-fit=cover">
    <?= Html::csrfMetaTags() ?>
    <title>Loading...</title>
    <?php $this->head() ?>
</head>

<body>
    <div id="main-mask-overlay" class="main-mask overlay"></div>
    <div id="main-mask" class="panel-body panel-loading main-mask loader"><?php echo Yii::t('app', 'Please wait ...'); ?></div>
    <div id="global-error"></div>
    <div id="category-drawer" style="width:60%"></div>
    <?php $this->beginBody() ?>
    <?php $this->endBody() ?>
</body>

</html>

<?php

$selectedDepartment = Yii::$app->request->get('dep', 1);
$selectedCategory = Yii::$app->request->get('cat');
$selectedCategoryText = '';
$selectedSubCategoryText = '';
if ($selectedCategory) {
    $selectedCategoryText = "yii.easyui.cashier.selectedCategory[$selectedDepartment] = {$selectedCategory};";

    $selectedSubcategory = Yii::$app->request->get('sub');
    if ($selectedSubcategory) {
        $selectedSubCategoryText = "yii.easyui.cashier.selectedSubcategory[$selectedCategory] = {$selectedSubcategory};";
    }
}

/**
 * @var backend\models\CashierMechine $mechine
 */
$mechine = Yii::$app->params['cashierMechine'];
$productStyle = '';
$productTitleStyle = '';

$username = Yii::$app->user->identity->username;
$mechineJson = Json::encode($mechine);
$locationsJson = Json::encode(Location::find()->asArray()->all());
$adjustmentReasonJson = Json::encode(StockAdjustmentReason::find()->where(['type' => 'shrinkage', 'status_active' => 1])->asArray()->all());
$paymentMethodJson = Json::encode(PaymentMethod::find()->where(['status_active' => 1])->asArray()->all());

if ($mechine['product_card_width']) {
    $productStyle .= 'width: ' . $mechine['product_card_width'] . 'px;';
}

if ($mechine['product_card_height']) {
    $productStyle .= 'height: ' . $mechine['product_card_height'] . 'px;';
}

if ($mechine['font_size']) {
    $productTitleStyle .= 'font-size: ' . $mechine['font_size'] . 'px;';
    $productTitleStyle .= 'line-height: ' . $mechine['font_size'] . 'px;';
}

$this->registerJs(
    <<<JS
    yii.easyui.locale = 'en-PG';
    yii.easyui.currency = 'PGK';
    yii.easyui.logoutUrl = '{$this->params['logoutUrl']}';
    yii.easyui.username = '{$this->params['userName']}';
    
    yii.easyui.setHost('app', '{$_ENV['URL_BASE']}');

    yii.easyui.cashier.selectedDepartment = '{$selectedDepartment}';
    {$selectedCategoryText}
    {$selectedSubCategoryText}

    yii.easyui.cashier.productCardStyle = '{$productStyle}';
    yii.easyui.cashier.productCardTitleStyle = '{$productTitleStyle}';
    yii.easyui.cashier.mechine = {$mechineJson};
    yii.easyui.cashier.locations = {$locationsJson};
    yii.easyui.cashier.adjustmentReason = {$adjustmentReasonJson};
    yii.easyui.cashier.paymentMethod = {$paymentMethodJson};
    
    yii.easyui.cashier.init();
JS
);
$this->endPage();
