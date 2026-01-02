class BranchSerializer < ApplicationSerializer
  self.root = :branch

  attributes :id, :name, :address, :phone, :active, :sort_order
end
