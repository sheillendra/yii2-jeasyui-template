<?php

namespace common\models;

use Yii;

/**
 * This is the model class for table "user".
 *
 * @property int $id
 * @property string $username
 * @property string $auth_key
 * @property string $password_hash
 * @property string|null $password_reset_token
 * @property string $email
 * @property int $status
 * @property int $created_at
 * @property int $updated_at
 * @property string|null $verification_token
 *
 * @property Category[] $categories
 * @property Category[] $categories0
 * @property Department[] $departments
 * @property Department[] $departments0
 * @property ProductBarcode[] $productBarcodes
 * @property ProductBarcode[] $productBarcodes0
 * @property ProductBatch[] $productBatches
 * @property ProductBatch[] $productBatches0
 * @property ProductConversion[] $productConversions
 * @property ProductConversion[] $productConversions0
 * @property ProductPackage[] $productPackages
 * @property ProductPackage[] $productPackages0
 * @property Product[] $products
 * @property Product[] $products0
 * @property StockAdjustmentItem[] $stockAdjustmentItems
 * @property StockAdjustmentItem[] $stockAdjustmentItems0
 * @property StockAdjustmentReason[] $stockAdjustmentReasons
 * @property StockAdjustmentReason[] $stockAdjustmentReasons0
 * @property StockAdjustment[] $stockAdjustments
 * @property StockAdjustment[] $stockAdjustments0
 * @property StockMovementSourceType[] $stockMovementSourceTypes
 * @property StockMovementSourceType[] $stockMovementSourceTypes0
 * @property StockMovement[] $stockMovements
 * @property StockTransferItem[] $stockTransferItems
 * @property StockTransferItem[] $stockTransferItems0
 * @property StockTransferItem[] $stockTransferItems1
 * @property StockTransferItem[] $stockTransferItems2
 * @property StockTransferItem[] $stockTransferItems3
 * @property StockTransferStatus[] $stockTransferStatuses
 * @property StockTransferStatus[] $stockTransferStatuses0
 * @property StockTransfer[] $stockTransfers
 * @property StockTransfer[] $stockTransfers0
 * @property Stock[] $stocks
 * @property Stock[] $stocks0
 * @property StoreType[] $storeTypes
 * @property StoreType[] $storeTypes0
 * @property Store[] $stores
 * @property Store[] $stores0
 * @property Subcategory[] $subcategories
 * @property Subcategory[] $subcategories0
 * @property Uom[] $uoms
 * @property Uom[] $uoms0
 */
class User extends \yii\db\ActiveRecord
{


    /**
     * {@inheritdoc}
     */
    public static function tableName()
    {
        return 'user';
    }

    /**
     * {@inheritdoc}
     */
    public function rules()
    {
        return [
            [['password_reset_token', 'verification_token'], 'default', 'value' => null],
            [['status'], 'default', 'value' => 10],
            [['username', 'auth_key', 'password_hash', 'email', 'created_at', 'updated_at'], 'required'],
            [['status', 'created_at', 'updated_at'], 'default', 'value' => null],
            [['status', 'created_at', 'updated_at'], 'integer'],
            [['username', 'password_hash', 'password_reset_token', 'email', 'verification_token'], 'string', 'max' => 255],
            [['auth_key'], 'string', 'max' => 32],
            [['email'], 'unique'],
            [['password_reset_token'], 'unique'],
            [['username'], 'unique'],
        ];
    }

    /**
     * {@inheritdoc}
     */
    public function attributeLabels()
    {
        return [
            'id' => 'ID',
            'username' => 'Username',
            'auth_key' => 'Auth Key',
            'password_hash' => 'Password Hash',
            'password_reset_token' => 'Password Reset Token',
            'email' => 'Email',
            'status' => 'Status',
            'created_at' => 'Created At',
            'updated_at' => 'Updated At',
            'verification_token' => 'Verification Token',
        ];
    }

    /**
     * Gets query for [[Categories]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getCategories()
    {
        return $this->hasMany(Category::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[Categories0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getCategories0()
    {
        return $this->hasMany(Category::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[Departments]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getDepartments()
    {
        return $this->hasMany(Department::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[Departments0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getDepartments0()
    {
        return $this->hasMany(Department::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[ProductBarcodes]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProductBarcodes()
    {
        return $this->hasMany(ProductBarcode::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[ProductBarcodes0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProductBarcodes0()
    {
        return $this->hasMany(ProductBarcode::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[ProductBatches]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProductBatches()
    {
        return $this->hasMany(ProductBatch::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[ProductBatches0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProductBatches0()
    {
        return $this->hasMany(ProductBatch::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[ProductConversions]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProductConversions()
    {
        return $this->hasMany(ProductConversion::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[ProductConversions0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProductConversions0()
    {
        return $this->hasMany(ProductConversion::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[ProductPackages]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProductPackages()
    {
        return $this->hasMany(ProductPackage::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[ProductPackages0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProductPackages0()
    {
        return $this->hasMany(ProductPackage::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[Products]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProducts()
    {
        return $this->hasMany(Product::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[Products0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProducts0()
    {
        return $this->hasMany(Product::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[StockAdjustmentItems]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockAdjustmentItems()
    {
        return $this->hasMany(StockAdjustmentItem::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[StockAdjustmentItems0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockAdjustmentItems0()
    {
        return $this->hasMany(StockAdjustmentItem::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[StockAdjustmentReasons]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockAdjustmentReasons()
    {
        return $this->hasMany(StockAdjustmentReason::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[StockAdjustmentReasons0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockAdjustmentReasons0()
    {
        return $this->hasMany(StockAdjustmentReason::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[StockAdjustments]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockAdjustments()
    {
        return $this->hasMany(StockAdjustment::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[StockAdjustments0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockAdjustments0()
    {
        return $this->hasMany(StockAdjustment::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[StockMovementSourceTypes]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockMovementSourceTypes()
    {
        return $this->hasMany(StockMovementSourceType::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[StockMovementSourceTypes0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockMovementSourceTypes0()
    {
        return $this->hasMany(StockMovementSourceType::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[StockMovements]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockMovements()
    {
        return $this->hasMany(StockMovement::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[StockTransferItems]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockTransferItems()
    {
        return $this->hasMany(StockTransferItem::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[StockTransferItems0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockTransferItems0()
    {
        return $this->hasMany(StockTransferItem::class, ['approved_by' => 'id']);
    }

    /**
     * Gets query for [[StockTransferItems1]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockTransferItems1()
    {
        return $this->hasMany(StockTransferItem::class, ['received_by' => 'id']);
    }

    /**
     * Gets query for [[StockTransferItems2]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockTransferItems2()
    {
        return $this->hasMany(StockTransferItem::class, ['rejected_by' => 'id']);
    }

    /**
     * Gets query for [[StockTransferItems3]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockTransferItems3()
    {
        return $this->hasMany(StockTransferItem::class, ['canceled_by' => 'id']);
    }

    /**
     * Gets query for [[StockTransferStatuses]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockTransferStatuses()
    {
        return $this->hasMany(StockTransferStatus::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[StockTransferStatuses0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockTransferStatuses0()
    {
        return $this->hasMany(StockTransferStatus::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[StockTransfers]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockTransfers()
    {
        return $this->hasMany(StockTransfer::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[StockTransfers0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStockTransfers0()
    {
        return $this->hasMany(StockTransfer::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[Stocks]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStocks()
    {
        return $this->hasMany(Stock::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[Stocks0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStocks0()
    {
        return $this->hasMany(Stock::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[StoreTypes]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStoreTypes()
    {
        return $this->hasMany(StoreType::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[StoreTypes0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStoreTypes0()
    {
        return $this->hasMany(StoreType::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[Stores]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStores()
    {
        return $this->hasMany(Store::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[Stores0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getStores0()
    {
        return $this->hasMany(Store::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[Subcategories]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getSubcategories()
    {
        return $this->hasMany(Subcategory::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[Subcategories0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getSubcategories0()
    {
        return $this->hasMany(Subcategory::class, ['updated_by' => 'id']);
    }

    /**
     * Gets query for [[Uoms]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getUoms()
    {
        return $this->hasMany(Uom::class, ['created_by' => 'id']);
    }

    /**
     * Gets query for [[Uoms0]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getUoms0()
    {
        return $this->hasMany(Uom::class, ['updated_by' => 'id']);
    }

}
