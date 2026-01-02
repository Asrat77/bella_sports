class ProductBadgeSerializer < ApplicationSerializer
  self.root = :product_badge

  attributes :id, :badge_type, :created_at
end
