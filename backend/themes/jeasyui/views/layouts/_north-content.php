<?php

use yii\helpers\Html;

/* @var $this \yii\web\View */

?>
<div style="padding-top: 5px">
    <div id="toggle-sidebar"></div>
    <div id="tools"></div>
    <div id="rbac"></div>
</div>
<div id="tools-menu"></div>
<div id="rbac-menu"></div>
<?php
$this->render('@app/views/layouts/_north-content-js.php');

$this->registerJs(
    <<<JS
    yii.easyui.afterInitAppLayout.push(()=>{
        // var rbacMenu = $('#rbac-menu').menu({});

        // rbacMenu.menu('appendItem', {
        //     text: 'Reset Default RBAC For Office',
        //     onclick: function () {
        //         yii.easyui.ajax.request({
        //             data: {
        //                 r: 'api/v1/user/reset-rbac',
        //             },
        //             host: 'it',
        //             type: 'GET',
        //         });
        //     }
        // });

        // $('#rbac').menubutton({
        //     //iconCls: 'fa-solid fa-bars',
        //     text: 'RBAC',
        //     plain: true,
        //     menu: rbacMenu,
        //     showEvent: 'mousedown',
        // });
    });
JS
);