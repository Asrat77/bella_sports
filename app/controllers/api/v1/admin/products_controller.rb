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
      :front_image,
      :back_image,
      gallery_images: []
    ]).permit!
  end
end
