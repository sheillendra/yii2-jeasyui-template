<?php

namespace sheillendra\jeasyui\components\helpers;

use Yii;

trait ExtModelTrait
{

    /**
     * This is flag this model call from SearchModel, 
     * Sometime we create beforeValidation but only for model as form
     */
    public $fromSearch = false;

    /**
     * 
     * @return type
     */
    public function behaviors()
    {
        return [
            'yii\behaviors\TimestampBehavior',
            'yii\behaviors\BlameableBehavior',
        ];
    }

    public function pdfId($data, $paramsKey = 'jwtKey')
    {
        return Yii::$app->security->hashData(
            implode('|', $data),
            Yii::$app->params[$paramsKey]
        );
    }

    /**
     * 
     * @param int $id
     * @return Array
     */
    public static function pdfIdExtract($id, $paramsKey = 'jwtKey')
    {
        return explode('|', Yii::$app->security->validateData(
            $id,
            Yii::$app->params[$paramsKey]
        ));
    }

    public function getUploadPath()
    {
        $path1 = Yii::getAlias('@uploads') . DIRECTORY_SEPARATOR . date('Y') . DIRECTORY_SEPARATOR . date('m');

        if (!is_dir($path1)) {
            mkdir($path1, 0777, true);
        }

        return $path1;
    }

    /**
     * ```php
     *   public function getEasyuiAttributes()
     *   {
     *       return [
     *           '_' => [
     *               'iconCls' => 'fa-solid fa-ticket',
     *               'formDialogHeight' => 550,
     *               'sortName' => 'date,id',
     *               'sortOrder' => 'desc,asc',
     *               'remoteSort' => true,
     *               'multiSort' => true,
     *               'extraAction' => [
     *                   'actionBarcode' => [
     *                       'params' => '$barcode, $queueNumber'
     *                       'return' => 'return \backend\models\Product::allBarcode($barcode, $queueNumber);'
     *                   ]
     *               ],
     *               'detail' => [
     *                    'type' => 'datagrid' //'propertygrid'
     *                    'data' => 'receipt-item-draft'
     *               ],
     *               // disable standar datagrid toolbar button
     *               'dgToolbar' => [
     *                   'create' => false,
     *                   'update' => false
     *                   //'delete' => false
     *               ],
     *           ],
     *           'id' => [
     *               'width' => 60,
     *               'hideFromGrid' => true,
     *           ],
     *           'category_id' => [
     *               'fieldAsText' => 'reff_no', //default is 'name'
     *               'filterAjaxMap' => [
     *                  'status_active' => 1
     *               ]
     *           ],
     *           'fix_price' => [
     *               'hideFromForm' => true,
     *               'hideFromGrid' => true,
     *               'format' => 'currency'
     *           ],
     *           'pdf_name' => [
     *               'hideFromForm' => true,
     *               'hideFromGrid' => true,
     *           ],
     *           'pdf_file' => [
     *               'input' => 'file',
     *               'accept' => 'pdf',
     *               'inputName' => 'inputFile',
     *               'fileName' => 'pdf_name',
     *           ],
     *           'date' => [
     *               'validType' => "'validDate','dateLessEqual[]'",
     *               'sortable' => true
     *           ]
     *       ];
     *   } 
     * ```
     */
    public function getEasyuiAttributes()
    {
        return [];
    }
}
