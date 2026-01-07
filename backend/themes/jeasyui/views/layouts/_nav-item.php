<?php

use yii\helpers\Url;

/* @var $this \yii\web\View */

$this->params['navItem'] = [
    'cashierDrawer' => [
        'id' => 'nav-cashier-drawer',
        'text' => '💰 Cashier Drawer',
        'attributes' => [
            'url' => Url::to(['/cashier-drawer'])
        ]
    ],
    'cashierDrawerType' => [
        'id' => 'nav-cashier-drawer-type',
        'text' => 'Cashier Drawer Type',
        'iconCls' => 'fa-solid fa-hand-holding-dollar',
        'attributes' => [
            'url' => Url::to(['/cashier-drawer-type'])
        ]
    ],
    'cashierMechine' => [
        'id' => 'nav-cashier-mechine',
        'text' => '🖥️ Cashier Machines',
        'attributes' => [
            'url' => Url::to(['/cashier-mechine'])
        ]
    ],
    'cashierMechineType' => [
        'id' => 'nav-cashier-mechine-type',
        'text' => '🧾 Cashier Mechine Type',
        'attributes' => [
            'url' => Url::to(['/cashier-mechine-type'])
        ]
    ],
    'cashierShift' => [
        'id' => 'nav-cashier-shift',
        'text' => '🕒 Cashier Shift',
        'attributes' => [
            'url' => Url::to(['/cashier-shift'])
        ]
    ],
    'cashierShiftSnapshot' => [
        'id' => 'nav-cashier-shift-snapshot',
        'text' => 'Cashier Shift Snapshot',
        'iconCls' => 'fa-solid fa-hand-holding-dollar',
        'attributes' => [
            'url' => Url::to(['/cashier-shift-snapshot'])
        ]
    ],
    'cashierShiftStatus' => [
        'id' => 'nav-cashier-shift-status',
        'text' => 'Cashier Shift Status',
        'iconCls' => 'fa-solid fa-hand-holding-dollar',
        'attributes' => [
            'url' => Url::to(['/cashier-shift-status'])
        ]
    ],
    'customer' => [
        'id' => 'nav-customer',
        'text' => 'Customer',
        'attributes' => [
            'url' => Url::to(['/customer'])
        ]
    ],
    'customerGroup' => [
        'id' => 'nav-customer-group',
        'text' => 'Customer Group',
        'iconCls' => 'fa-solid fa-script',
        'attributes' => [
            'url' => Url::to(['/customer-group'])
        ]
    ],
    'invoice' => [
        'id' => 'nav-invoice',
        'text' => '💲 Invoice',
        'attributes' => [
            'url' => Url::to(['/invoice'])
        ]
    ],
    'invoiceItem' => [
        'id' => 'nav-invoice-item',
        'text' => '💲 Invoice Item',
        'attributes' => [
            'url' => Url::to(['/invoice-item'])
        ]
    ],
    'location' => [
        'id' => 'nav-location',
        'text' => '📍 Locations',
        'attributes' => [
            'url' => Url::to(['/location'])
        ]
    ],
    'locationType' => [
        'id' => 'nav-location-type',
        'text' => '🧭 Types',
        'attributes' => [
            'url' => Url::to(['/location-type'])
        ]
    ],
    'orderDocket' => [
        'id' => 'nav-order-docket',
        'text' => '📏 Order DOcket',
        'attributes' => [
            'url' => Url::to(['/order-docket'])
        ]
    ],
    'orderDocketItem' => [
        'id' => 'nav-order-docket-item',
        'text' => '📏 Order DOcket Item',
        'attributes' => [
            'url' => Url::to(['/order-docket-item'])
        ]
    ],
    'payment' => [
        'id' => 'nav-payment',
        'text' => '💲 Payment',
        'attributes' => [
            'url' => Url::to(['/payment'])
        ]
    ],
    'paymentMethod' => [
        'id' => 'nav-payment-method',
        'text' => '💲 Payment Method',
        'attributes' => [
            'url' => Url::to(['/payment-method'])
        ]
    ],
    'printerConnectionType' => [
        'id' => 'nav-printer-connection-type',
        'text' => '📏 Printer Connection Type',
        'attributes' => [
            'url' => Url::to(['/printer-connection-type'])
        ]
    ],
    'productBatch' => [
        'id' => 'nav-product-batch',
        'text' => 'Product Batch',
        'attributes' => [
            'url' => Url::to(['/product-batch'])
        ]
    ],
    'productCategory' => [
        'id' => 'nav-product-category',
        'text' => '🗂️ Categories',
        'attributes' => [
            'url' => Url::to(['/product-category'])
        ]
    ],
    'productCategoryLocation' => [
        'id' => 'nav-product-category-location',
        'text' => '📌 Category Assignment',
        'attributes' => [
            'url' => Url::to(['/product-category-location'])
        ]
    ],
    'product' => [
        'id' => 'nav-product',
        'text' => '📋 Product List',
        'attributes' => [
            'url' => Url::to(['/product'])
        ]
    ],
    'productConversion' => [
        'id' => 'nav-product-conversion',
        'text' => '📏 Conversion',
        'attributes' => [
            'url' => Url::to(['/product-conversion'])
        ]
    ],
    'productLocation' => [
        'id' => 'nav-product-location',
        'text' => '📊 Product in Location',
        'attributes' => [
            'url' => Url::to(['/product-location'])
        ]
    ],
    'productLocationServing' => [
        'id' => 'nav-product-location-serving',
        'text' => '📊 Product Location Serving',
        'attributes' => [
            'url' => Url::to(['/product-location-serving'])
        ]
    ],
    'productLocationServingType' => [
        'id' => 'nav-product-location-serving-type',
        'text' => '📊 Product Location Serving',
        'attributes' => [
            'url' => Url::to(['/product-location-serving-type'])
        ]
    ],
    'productPackage' => [
        'id' => 'nav-product-package',
        'text' => '📏 Package',
        'attributes' => [
            'url' => Url::to(['/product-package'])
        ]
    ],
    'productServing' => [
        'id' => 'nav-product-serving',
        'text' => '📏 Serving',
        'attributes' => [
            'url' => Url::to(['/product-serving'])
        ]
    ],
    'productServingType' => [
        'id' => 'nav-product-serving-type',
        'text' => '📏 Serving',
        'attributes' => [
            'url' => Url::to(['/product-serving-type'])
        ]
    ],
    'promoApplyType' => [
        'id' => 'nav-promo-apply-type',
        'text' => 'Promo Apply Type',
        'attributes' => [
            'url' => Url::to(['/promo-apply-type'])
        ]
    ],
    'promo' => [
        'id' => 'nav-promo',
        'text' => 'Promo',
        'iconCls' => 'fa-solid fa-hand-holding-dollar',
        'attributes' => [
            'url' => Url::to(['/promo'])
        ]
    ],
    'promoScope' => [
        'id' => 'nav-promo-scope',
        'text' => 'Promo Scope',
        'attributes' => [
            'url' => Url::to(['/promo-scope'])
        ]
    ],
    'promoType' => [
        'id' => 'nav-promo-type',
        'text' => 'Promo Type',
        'attributes' => [
            'url' => Url::to(['/promo-type'])
        ]
    ],
    'purchaseOrder' => [
        'id' => 'nav-purchase-order',
        'text' => '📦 Purchase Order',
        'attributes' => [
            'url' => Url::to(['/purchase-order'])
        ]
    ],
    'queue' => [
        'id' => 'nav-queue',
        'text' => '📏 Queue',
        'attributes' => [
            'url' => Url::to(['/queue'])
        ]
    ],
    'receipt' => [
        'id' => 'nav-receipt',
        'text' => '🛒 Sales',
        'attributes' => [
            'url' => Url::to(['/receipt'])
        ]
    ],
    'receiptDraft' => [
        'id' => 'nav-receipt-draft',
        'text' => '📝 Draft Receipts',
        'attributes' => [
            'url' => Url::to(['/receipt-draft'])
        ]
    ],
    'receiptItem' => [
        'id' => 'nav-receipt-item',
        'text' => 'Receipt Item',
        'iconCls' => 'fa-solid fa-script',
        'attributes' => [
            'url' => Url::to(['/receipt-item'])
        ]
    ],
    'receiptItemDraft' => [
        'id' => 'nav-receipt-item-draft',
        'text' => 'Receipt Item Draft',
        'iconCls' => 'fa-solid fa-script',
        'attributes' => [
            'url' => Url::to(['/receipt-item-draft'])
        ]
    ],
    'receiptPrinterClass' => [
        'id' => 'nav-receipt-printer-class',
        'text' => '📏 Receipt Printer',
        'attributes' => [
            'url' => Url::to(['/receipt-printer-class'])
        ]
    ],
    'receiptTaxDraft' => [
        'id' => 'nav-receipt-tax-draft',
        'text' => 'Receipt Tax Draft',
        'iconCls' => 'fa-solid fa-script',
        'attributes' => [
            'url' => Url::to(['/receipt-tax-draft'])
        ]
    ],
    'registerPosTerminal' => [
        'id' => 'nav-register-pos-terminal',
        'text' => '🧩 UUID Mechine',
        'attributes' => [
            'url' => Url::to(['/register-pos-terminal'])
        ]
    ],
    'salesReturn' => [
        'id' => 'nav-sales-return',
        'text' => '↩️ Sales Return',
        'attributes' => [
            'url' => Url::to(['/sales-return'])
        ]
    ],
    'salesReturnItem' => [
        'id' => 'nav-sales-return-item',
        'text' => '🧾 Sales Return Item',
        'attributes' => [
            'url' => Url::to(['/sales-return-item'])
        ]
    ],
    'stockAdjustment' => [
        'id' => 'nav-stock-adjustment',
        'text' => '🛠️ Adjustments',
        'attributes' => [
            'url' => Url::to(['/stock-adjustment'])
        ]
    ],
    'stockAdjustmentItem' => [
        'id' => 'nav-stock-adjustment-item',
        'text' => '🛠️ Adjustments Item',
        'attributes' => [
            'url' => Url::to(['/stock-adjustment-item'])
        ]
    ],
    'stockAdjustmentReason' => [
        'id' => 'nav-stock-adjustment-reason',
        'text' => 'Stock Adjustment Reason',
        'attributes' => [
            'url' => Url::to(['/stock-adjustment-reason'])
        ]
    ],
    'stockAdjustmentStatus' => [
        'id' => 'nav-stock-adjustment-status',
        'text' => 'Stock Adjustment Status',
        'attributes' => [
            'url' => Url::to(['/stock-adjustment-status'])
        ]
    ],
    'stock' => [
        'id' => 'nav-stock',
        'text' => '📊 Stock Overview',
        'attributes' => [
            'url' => Url::to(['/stock'])
        ]
    ],
    'stockMovement' => [
        'id' => 'nav-stock-movement',
        'text' => '🔄 Stock Movements',
        'attributes' => [
            'url' => Url::to(['/stock-movement'])
        ]
    ],
    'stockMovementSourceType' => [
        'id' => 'nav-stock-movement-source-type',
        'text' => '🧾 Stock Movement Types',
        'attributes' => [
            'url' => Url::to(['/stock-movement-source-type'])
        ]
    ],
    'stockTransfer' => [
        'id' => 'nav-stock-transfer',
        'text' => '📏 Stock Transfer',
        'attributes' => [
            'url' => Url::to(['/stock-transfer'])
        ]
    ],
    'stockTransferItem' => [
        'id' => 'nav-stock-transfer-item',
        'text' => '📏 Stock Transfer Item',
        'attributes' => [
            'url' => Url::to(['/stock-transfer-item'])
        ]
    ],
    'stockTransferStatus' => [
        'id' => 'nav-stock-transfer-status',
        'text' => '📏 Stock Transfer Status',
        'attributes' => [
            'url' => Url::to(['/stock-transfer-status'])
        ]
    ],
    'supplier' => [
        'id' => 'nav-supplier',
        'text' => '🧑‍💼 Supplier',
        'attributes' => [
            'url' => Url::to(['/supplier'])
        ]
    ],
    'tax' => [
        'id' => 'nav-tax',
        'text' => '💲 Tax Configuration',
        'attributes' => [
            'url' => Url::to(['/tax'])
        ]
    ],
    'uom' => [
        'id' => 'nav-uom',
        'text' => '📏 UOM',
        'attributes' => [
            'url' => Url::to(['/uom'])
        ]
    ],
    'user' => [
        'id' => 'nav-user',
        'text' => 'User',
        'attributes' => [
            'url' => Url::to(['/user'])
        ]
    ],
    'vwProductLocation' => [
        'id' => 'nav-vw-product-location',
        'text' => '📏 View Product Location',
        'attributes' => [
            'url' => Url::to(['/vw-product-location'])
        ]
    ],
];

$this->params['defaultSelectedNav'] = 'nav-cashier-drawer';