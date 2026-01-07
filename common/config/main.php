<?php
return [
    'aliases' => [
        '@bower' => '@vendor/bower-asset',
        '@npm'   => '@vendor/npm-asset',
    ],
    'vendorPath' => dirname(dirname(__DIR__)) . '/vendor',
    'timeZone' => 'Pacific/Port_Moresby',
    'components' => [
        'cache' => [
            'class' => \yii\caching\FileCache::class,
        ],
        'authManager' => [
            'class' => 'yii\rbac\DbManager',
        ],
        'formatter' => [
            'class' => 'yii\i18n\Formatter',
            'locale' => 'en-PG',
            'currencyCode' => 'PGK',
            'thousandSeparator' => ',',
            'decimalSeparator' => '.',
            'currencyDecimalSeparator' => '.'
        ],
    ],
];
