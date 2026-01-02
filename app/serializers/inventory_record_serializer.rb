class InventoryRecordSerializer < ApplicationSerializer
  self.root = :inventory_record

  attributes :id,
    :size,
    :quantity,
    :created_at,
    :updated_at

  belongs_to :product, serializer: ProductSerializer
  belongs_to :branch, serializer: BranchSerializer
end
