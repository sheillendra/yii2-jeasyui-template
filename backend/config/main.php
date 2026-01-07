<?php
$params = array_merge(
    require __DIR__ . '/../../common/config/params.php',
    require __DIR__ . '/../../common/config/params-local.php',
    require __DIR__ . '/params.php',
    require __DIR__ . '/params-local.php'
);

return [
    'id' => 'app-backend',
    'name' => 'HRIS Admin',
    'basePath' => dirname(__DIR__),
    'controllerNamespace' => 'backend\controllers',
    'bootstrap' => ['log'],
    'modules' => [
        'api' => [
            'class' => 'backend\modules\api\Module',
            'modules' => [
                'v1' => [
                    'class' => 'backend\modules\api\modules\v1\Module',
                    'modules' => [
                        'jeasyui' => [
                            'class' => 'backend\modules\api\modules\v1\modules\jeasyui\Module',
                        ]
                    ]
                ]
            ]
        ],
        'jeasyui' => [
            'basePath' => '@sheillendra/jeasyui',
            'class' => 'sheillendra\jeasyui\Module',
            'modules' => [
                'api' => [
                    'basePath' => '@sheillendra/jeasyui/modules/api',
                    'class' => 'sheillendra\jeasyui\modules\api\Module',
                    'modules' => [
                        'jeasyui' => [
                            'basePath' => '@sheillendra/jeasyui/modules/api/modules/jeasyui',
                            'class' => 'sheillendra\jeasyui\modules\api\modules\jeasyui\Module',
                        ]
                    ]
                ]
            ]
        ]
    ],
    'components' => [
        'request' => [
            'csrfParam' => '_csrf-backend-sheillendra-pos',
        ],
        'response' => [
            'class' => yii\web\Response::class,
            'on beforeSend' => function ($event) {
                $response = $event->sender;
                if (\Yii::$app->request->enableCsrfValidation) {
                    $response->headers->set('X-Csrf-Token', \Yii::$app->request->getCsrfToken());
                }
            },
        ],
        'user' => [
            'identityClass' => 'backend\models\User',
            'enableAutoLogin' => true,
            'identityCookie' => ['name' => '_identity-backend-sheillendra-pos', 'httpOnly' => true],
        ],
        'session' => [
            'class' => 'yii\web\DbSession',
            // this is the name of the session cookie used for login on the backend
            'name' => 'advanced-backend-sheillendra-pos',
        ],
        'log' => [
            'traceLevel' => YII_DEBUG ? 3 : 0,
            'targets' => [
                [
                    'class' => \yii\log\FileTarget::class,
                    'levels' => ['error', 'warning'],
                ],
            ],
        ],
        'errorHandler' => [
            'errorAction' => 'site/error',
        ],
        /*
        'urlManager' => [
            'enablePrettyUrl' => true,
            'showScriptName' => false,
            'rules' => [
            ],
        ],
        */
        'view' => [
            'theme' => [
                'pathMap' => [
                    '@app/views' => [
                        '@app/themes/jeasyui/views',
                        '@common/themes/jeasyui/views',
                        '@sheillendra/jeasyui/views',
                        '@app/themes/basic/views'
                    ],
                    '@app/modules' => [
                        '@app/themes/jeasyui/modules',
                        '@sheillendra/jeasyui/views',
                        '@app/themes/basic/modules',
                    ],
                    '@app/widgets' => [
                        '@app/themes/jeasyui/widgets',
                        '@sheillendra/jeasyui/views',
                        '@app/themes/basic/widgets',
                    ]
                ],
            ],
        ],
    ],
    'params' => $params,
];
