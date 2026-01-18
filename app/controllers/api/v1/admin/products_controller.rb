class Api::V1::Admin::ProductsController < Api::V1::Admin::BaseController
  def index
    data = Product.includes(eager_loaded_associations).active

    super do
      data
    end
  end

  def create
    @obj = @clazz.new(model_params)

    if @obj.save
      render_success(data: @obj, serializer_options: {}, status: :created)
    else
      render_error(errors: @obj.errors.full_messages, status: :unprocessable_entity)
    end
  end

  def update
    @obj = @clazz.find(params[:id])

    if @obj.update(model_params)
      render_success(data: @obj, serializer_options: {}, status: :ok)
    else
      render_error(errors: @obj.errors.full_messages, status: :unprocessable_entity)
    end
  end

  def destroy
    @obj = @clazz.find(params[:id])
    @obj.destroy
    head :no_content
  end

  def form_options
    render json: {
      clubs: Club.active.order(:name).select(:id, :name),
      seasons: Season.active.order(sort_order: :desc).select(:id, :name),
      kit_categories: KitCategory.order(:sort_order).map { |c| { id: c.id, name: c.name, kit_types: c.kit_types.select(:id, :name) } },
      product_categories: ProductCategory.order(:sort_order).map { |c| { id: c.id, name: c.name, product_type: c.product_type, age_group: c.age_group, valid_sizes: c.valid_sizes } },
      branches: Branch.active.order(:sort_order).select(:id, :name)
    }
  end

  private

  def model_params
    params.expect(product: [
      :name,
      :club_id,
      :season_id,
      :kit_category_id,
      :kit_type_id,
      :product_category_id,
      :customization_price,
      :description,
      :active,
      :thumbnail_image,
      :back_image,
      { gallery_images: [] },
      { inventory_records_attributes: [:id, :branch_id, :size, :quantity, :_destroy] },
      { product_badges_attributes: [:id, :badge_type, :_destroy] }
    ]).permit!
  end
end
