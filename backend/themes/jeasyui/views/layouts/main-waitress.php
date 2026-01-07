<?php

use backend\models\ProductLocationServing;
use backend\models\ProductLocationServingType;
use backend\models\ProductServing;
use backend\models\ProductServingType;
use backend\models\Queue;
use backend\themes\jeasyui\assets\WaitressAsset;
use yii\helpers\Html;
use yii\helpers\Json;

/* @var $this \yii\web\View */
/* @var $content string */
/* @var $waitressMechine \backend\models\WaitressMechine */

WaitressAsset::register($this);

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
    $selectedCategoryText = "yii.easyui.waitress.selectedCategory[$selectedDepartment] = {$selectedCategory};";

    $selectedSubcategory = Yii::$app->request->get('sub');
    if ($selectedSubcategory) {
        $selectedSubCategoryText = "yii.easyui.waitress.selectedSubcategory[$selectedCategory] = {$selectedSubcategory};";
    }
}

$mechine = Yii::$app->params['cashierMechine'];
$productStyle = '';
$productTitleStyle = '';

$username = Yii::$app->user->identity->username;
$mechineJson = Json::encode($mechine);
$servingsJson = Json::encode(ProductServing::find()->indexBy('id')->asArray()->all());
$servingTypesJson = Json::encode(ProductServingType::find()->indexBy('id')->asArray()->all());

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

$queueDetail = Json::encode(Queue::find()->select(['name'])->where(['location_id' => $mechine['location_id']])->indexBy('queue_number')->asArray()->column());

$this->registerJs(
    <<<JS
    yii.easyui.locale = 'en-PG';
    yii.easyui.currency = 'PGK';
    yii.easyui.logoutUrl = '{$this->params['logoutUrl']}';
    yii.easyui.username = '{$this->params['userName']}';
    
    yii.easyui.setHost('app', '{$_ENV['URL_BASE']}');
    yii.easyui.waitress.selectedDepartment = '{$selectedDepartment}';
    yii.easyui.waitress.productCardStyle = '{$productStyle}';
    yii.easyui.waitress.productCardTitleStyle = '{$productTitleStyle}';
    yii.easyui.waitress.mechine = {$mechineJson};
    yii.easyui.waitress.servings = {$servingsJson};
    yii.easyui.waitress.servingTypes = {$servingTypesJson};
    yii.easyui.waitress.username = '{$username}';
    yii.easyui.waitress.eastWidth = '20%';
    yii.easyui.waitress.paralelQueue = {$_ENV['QUEUE_MAX']};
    yii.easyui.waitress.queueDetail = {$queueDetail};
    {$selectedCategoryText}
    {$selectedSubCategoryText}
    yii.easyui.waitress.init();
JS
);
$this->endPage();
