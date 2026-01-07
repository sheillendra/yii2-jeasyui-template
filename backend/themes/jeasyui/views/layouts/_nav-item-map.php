<?php

use backend\models\User;
use yii\helpers\Url;
use yii\web\JsExpression;

$originalNavItem = $this->params['navItem'];

$this->params['navItem'] = [];

$this->params['navItem'][] = [
    'id' => 'nav-dashboard',
    'text' => '🧾 Dashboard',
    'attributes' => [
        'url' => Url::to(['/'])
    ]
];

if (Yii::$app->user->can(User::ADMIN_ROLE)) {
    
    $settingChild = [];
    $settingChild[] = $originalNavItem['receiptPrinterClass'];
    $settingChild[] = $originalNavItem['paymentMethod'];
    $settingChild[] = $originalNavItem['cashierShiftStatus'];

    $settingChild[] = [
        'id' => 'nav-user',
        'text' => '👤 User Management',
        'attributes' => [
            'url' => Url::to(['/jeasyui/user'])
        ]
    ];

    $this->params['navItem'][] = [
        'text' => '🔧 Settings',
        'state' => 'closed',
        'children' => $settingChild
    ];
}
