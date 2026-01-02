module Searchable
  extend ActiveSupport::Concern

  included do
    include PgSearch::Model

    pg_search_scope :search,
      against: [ :name ],
      associated_against: {
        club: :name,
        season: :name,
        kit_category: :name,
        kit_type: :name,
        product_category: :name
      },
      using: {
        tsearch: { prefix: true }
      }
  end
end
