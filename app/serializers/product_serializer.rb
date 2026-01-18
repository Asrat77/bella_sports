class ProductSerializer < ApplicationSerializer
  attributes :id,
    :name,
    :price,
    :price_formatted,
    :customization_price,
    :customization_price_formatted,
    :description,
    :active,
    :thumbnail_image_url,
    :back_image_url,
    :gallery_image_urls,
    :badges,
    :stock_levels,
    :club_id,
    :club_name,
    :season_id,
    :season_name,
    :kit_category_id,
    :kit_category_name,
    :kit_type_id,
    :kit_type_name,
    :product_category_id,
    :product_category_name,
    :age_group

  has_many :product_badges, serializer: ProductBadgeSerializer
  has_many :inventory_records, serializer: InventoryRecordSerializer

  def price_formatted
    "#{format_price(object.price)} ETB"
  end

  def customization_price_formatted
    "#{format_price(object.customization_price)} ETB"
  end

  def thumbnail_image_url
    return nil unless object.thumbnail_image.attached?
    Rails.application.routes.url_helpers.rails_blob_url(object.thumbnail_image, host: ENV["API_HOST"] || "localhost:3000")
  end

  def back_image_url
    return nil unless object.back_image.attached?
    Rails.application.routes.url_helpers.rails_blob_url(object.back_image, host: ENV["API_HOST"] || "localhost:3000")
  end

  def badges
    object.product_badges.pluck(:badge_type)
  end

  def stock_levels
    object.inventory_records.map do |record|
      { size: record.size, quantity: record.quantity }
    end
  end

  def gallery_image_urls
    object.gallery_images.map do |image|
      Rails.application.routes.url_helpers.rails_blob_url(image, host: ENV["API_HOST"] || "localhost:3000")
    end
  end

  def club_id
    object.club_id
  end

  def club_name
    object.club_name
  end

  def season_id
    object.season_id
  end

  def season_name
    object.season_name
  end

  def kit_category_id
    object.kit_category_id
  end

  def kit_category_name
    object.kit_category_name
  end

  def kit_type_id
    object.kit_type_id
  end

  def kit_type_name
    object.kit_type_name
  end

  def product_category_id
    object.product_category_id
  end

  def product_category_name
    object.product_category_name
  end

  def age_group
    object.age_group
  end
end
