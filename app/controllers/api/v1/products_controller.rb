class Api::V1::ProductsController < Api::V1::BaseController
  # Override eager loaded associations
  def eager_loaded_associations
    %i[product_badges inventory_records]
  end

  # Define what columns can be ordered by
  def allowed_order_columns
    %w[id created_at updated_at name price]
  end

  # Custom index action for products with special filtering
  def index
    # Start with active products only
    data = @clazz.active

    super do
      data
    end
  end

  # Search endpoint
  def search
    data = @clazz.active

    if params[:q].present?
      data = data.search(params[:q])
    end

    index do
      data
    end
  end

  # Categories endpoint - returns filter options
  def categories
    filter_options = {
      clubs: Club.all.map { |c| { id: c.id, name: c.name } },
      seasons: Season.all.map { |s| { id: s.id, name: s.name } },
      kit_categories: KitCategory.all.map { |kc| { id: kc.id, name: kc.name } },
      kit_types: KitType.all.map { |kt| { id: kt.id, name: kt.name } },
      product_categories: ProductCategory.all.map { |pc| { id: pc.id, name: pc.name, age_group: pc.age_group } }
    }

    render_success(data: filter_options, serializer_options: {})
  end

  private

  def model_params
    params.expect(product: [
      :name,
      :price,
      :club_id,
      :season_id,
      :kit_category_id,
      :kit_type_id,
      :product_category_id,
      :customization_price,
      :description,
      :front_image,
      :back_image,
      gallery_images: []
    ]).permit!
  end
end
