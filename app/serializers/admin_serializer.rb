class AdminSerializer < ApplicationSerializer
  self.root = :admin

  attributes :id, :email, :name, :active, :created_at
end
