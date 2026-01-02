class GiveawaySerializer < ApplicationSerializer
  self.root = :giveaway

  attributes :id, :size, :quantity, :recipient_name, :recipient_contact, :reason, :status, :admin_notes, :created_at

  belongs_to :product, serializer: ProductSerializer
  belongs_to :created_by_admin, serializer: AdminSerializer
end
