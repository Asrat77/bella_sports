class StockTransferSerializer < ApplicationSerializer
  self.root = :stock_transfer

  attributes :id, :size, :quantity, :notes, :created_at

  belongs_to :from_branch, serializer: BranchSerializer
  belongs_to :to_branch, serializer: BranchSerializer
  belongs_to :product, serializer: ProductSerializer
  belongs_to :created_by_admin, serializer: AdminSerializer
end
