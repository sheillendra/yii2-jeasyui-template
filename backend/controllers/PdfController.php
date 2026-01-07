<?php

namespace backend\controllers;

use backend\models\CashierShift;
use Exception;
use Yii;
use yii\web\BadRequestHttpException;

class PdfController extends \sheillendra\jeasyui\controllers\PdfController
{

    /**
     * @param $token
     * @param boolean $force jika true, maka akan maksa untuk generate baru
     * @param boolean $raw menampilkan html, tidak sampai generate pdf
     */
    public function actionCashierShift($id, $force = 0, $raw = 0, $type = 'snapshot')
    {
        $model = CashierShift::findOne(['id' => $id]);
        if (!$model) {
            return 'Data not found';
        }

        $path1 = $model->getUploadPath();
        $modelFilename = '';
        if (isset($model->pdf_filename[$type])) {
            $modelFilename = $path1 . DIRECTORY_SEPARATOR . $model->pdf_filename[$type];
        }

        if (!isset($model->pdf_filename[$type]) || $force == 1 || !$model->pdf_filename || !is_file($modelFilename)) {
            try {
                $filename = str_replace('.', '_', microtime(true)) . '.pdf';
                $params = [
                    'model' => $model,
                    'path' => $path1,
                    'force' => $force
                ];
                if ($raw) {
                    return $this->render($type, $params);
                }
                if ($this->generatePdf(
                    $type,
                    $params,
                    $path1 . DIRECTORY_SEPARATOR . $filename
                )) {
                    $data = [$type => $filename];
                    $model->pdf_filename = $data;
                    if (!$model->save()) {
                        print_r(implode(';', $model->getFirstErrors()));
                    }

                    //menghapus file lama jika maksa generate
                    if ($force == 1 && $modelFilename) {
                        unlink($modelFilename);
                    }

                    $modelFilename = $path1 . DIRECTORY_SEPARATOR . $filename;
                }
            } catch (\Exception $e) {
                print_r($e->getMessage());
            }
        }

        $info = pathinfo($model->pdf_filename[$type]);
        return $this->response($modelFilename, $info);
    }
}
