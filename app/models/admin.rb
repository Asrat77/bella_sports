class Admin < ApplicationRecord
  has_secure_password

  has_many :order_statuses, foreign_key: :creator_id

  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :name, presence: true

  enum :role, { admin: 0, super_admin: 1 }

  scope :active, -> { where(active: true) }

  before_create :generate_api_token

  def generate_api_token
    self.api_token = SecureRandom.hex(32)
  end

  def regenerate_api_token!
    update!(api_token: SecureRandom.hex(32))
  end
end
