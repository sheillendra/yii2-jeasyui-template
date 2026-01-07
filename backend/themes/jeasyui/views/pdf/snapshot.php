<?php
/* @var $model \common\models\SppdExt */

use backend\models\CashierShiftSnapshot;

$snapshots = CashierShiftSnapshot::findAll(['shift_id' => $model->id]);
?>
<html>

<body>
    <style>
        @page {
            margin: 1cm;
            padding: 0;
            size: A4 landscape;
            font-size: 14px;
        }

        body {
            font-family: TimesNewRoman, "Times New Roman", Times, Tahoma, sans-serif;
            text-align: justify;
            background-position: right bottom;
            background-repeat: no-repeat;
        }
    </style>
    <div style="margin-right: 0">
        <table border="0" cellpadding="0" cellspacing="0" style="width: 100%">
            <tr>
                <td style="text-align: center; font-size: 18px;font-weight: bold">CASHIER SNAPSHOT STOCK</td>
            </tr>
            <tr>
                <table border="0" cellpadding="0" cellspacing="3" style="width: 100%; text-align: center">
                    <tr style="background-color: black; color: white;">
                        <td>Location</td>
                        <td>Open By</td>
                        <td>Opening Cash</td>
                        <td>Closing Cash</td>
                        <td>Opening Time</td>
                        <td>Closing Time</td>
                        <td>Generate time</td>
                    </tr>
                    <tr>
                        <td><?= $model->location->name ?></td>
                        <td><?= $model->createdBy->username ?></td>
                        <td><?= $model->opening_cash ?></td>
                        <td><?= $model->closing_cash ?></td>
                        <td><?= date('r', $model->created_at) ?></td>
                        <td><?= date('r', $snapshots[0]->updated_at) ?></td>
                        <td><?= date('r', $model->updated_at) ?></td>
                    </tr>
                </table>
            </tr>
            <tr>
                <table border="0" cellpadding="0" cellspacing="2" style="width: 100%;text-align: center">
                    <tr style="background-color: black; color: white;">
                        <td rowspan="2">No.</td>
                        <td rowspan="2">Product Name</td>
                        <td rowspan="2">UOM</td>
                        <td colspan="2">Opening Stock</td>
                        <td rowspan="2">Adjusment</td>
                        <td colspan="3">IN</td>
                        <td colspan="3">OUT</td>
                        <td colspan="2">Closing Stock</td>
                    </tr>
                    <tr style="background-color: black; color: white;">
                        <td>System</td>
                        <td>Real</td>
                        <td>Transfer</td>
                        <td>Conversion</td>
                        <td>Sale Return</td>
                        <td>Transfer</td>
                        <td>Conversion</td>
                        <td>Sale</td>
                        <td>System</td>
                        <td>Real</td>
                    </tr>
                    <?php
                    $i = 1;
                    $bkgClr = ['white', 'lightgrey'];
                    $c = 0;
                    foreach ($snapshots as $snapshot) :
                        $infoOpen = '';
                        $infoClosing = '';
                        if ($snapshot->system_stock_at_open > $snapshot->real_stock_at_open) {
                            $infoOpen = '<span style="color: red">(' . ($snapshot->real_stock_at_open - $snapshot->system_stock_at_open) . ')</span>';
                        } else if ($snapshot->system_stock_at_open < $snapshot->real_stock_at_open) {
                            $infoOpen = '<span style="color: blue">(+' . ($snapshot->real_stock_at_open - $snapshot->system_stock_at_open) . ')</span>';
                        }

                        if ($snapshot->system_stock_at_close > $snapshot->real_stock_at_close) {
                            $infoClosing = '<span style="color: red">(' . ($snapshot->real_stock_at_close - $snapshot->system_stock_at_close) . ')</span>';
                        } else if ($snapshot->system_stock_at_close < $snapshot->real_stock_at_close) {
                            $infoClosing = '<span style="color: blue">(+' . ($snapshot->real_stock_at_close - $snapshot->system_stock_at_close) . ')</span>';
                        }
                    ?>
                        <tr style="background-color: <?= $bkgClr[$c] ?>;">
                            <td style="text-align: right; padding-right: 5px"><?= $i ?>.</td>
                            <td style="text-align: left; padding-left: 5px"><?= $snapshot->product->name ?></td>
                            <td style="text-align: left; padding-left: 5px"><?= $snapshot->product->uom->name ?></td>
                            <td style="text-align: right; padding-right: 5px"><?= $snapshot->system_stock_at_open != 0 ? $snapshot->system_stock_at_open : '' ?></td>
                            <td style="text-align: right; padding-right: 5px"><?= $infoOpen ?> <?= $snapshot->real_stock_at_open != 0 ? $snapshot->real_stock_at_open : '' ?></span></td>
                            <td style="text-align: right; padding-right: 5px"><?= $snapshot->adjustment != 0 ? $snapshot->adjustment : '' ?></td>
                            <td style="text-align: right; padding-right: 5px"><?= $snapshot->in_transfer != 0 ? $snapshot->in_transfer : '' ?></td>
                            <td style="text-align: right; padding-right: 5px"><?= $snapshot->in_conversion != 0 ? $snapshot->in_conversion : '' ?></td>
                            <td style="text-align: right; padding-right: 5px"><?= $snapshot->sale_return != 0 ? $snapshot->sale_return : '' ?></td>
                            <td style="text-align: right; padding-right: 5px"><?= $snapshot->out_transfer != 0 ? $snapshot->out_transfer : '' ?></td>
                            <td style="text-align: right; padding-right: 5px"><?= $snapshot->out_conversion != 0 ? $snapshot->out_conversion : '' ?></td>
                            <td style="text-align: right; padding-right: 5px"><?= $snapshot->sale != 0 ? $snapshot->sale : '' ?></td>
                            <td style="text-align: right; padding-right: 5px"><?= $snapshot->system_stock_at_close != 0 ? $snapshot->system_stock_at_close : '' ?></td>
                            <td style="text-align: right; padding-right: 5px"><?= $snapshot->real_stock_at_close != 0 ? $snapshot->real_stock_at_close : '' ?><?= $infoClosing ?></td>
                        </tr>
                    <?php
                        $c = 1 - $c;
                        $i++;
                    endforeach; ?>
                </table>
            </tr>
            <?php ?>
        </table>
    </div>
</body>

</html>