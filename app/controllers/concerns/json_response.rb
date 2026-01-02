module JsonResponse
  extend ActiveSupport::Concern

  private

  def render_success(data:, serializer_options: {}, status: :ok)
    serializer = determine_serializer(data)

    if data.is_a?(ActiveRecord::Relation) || data.is_a?(Array)
      serialized_data = data.map { |item| serializer.new(item, serializer_options).serializable_hash }
      render(json: serialized_data, status: status)
    else
      render(
        json: serializer ? serializer.new(data, serializer_options).serializable_hash : data,
        status: status
      )
    end
  end

  def render_error(error: nil, errors: nil, status: :internal_server_error)
    response_data = {}

    if error
      response_data[:error] = error
    elsif errors
      response_data[:errors] = Array(errors)
    end

    render json: response_data, status: status
  end

  def render_unauthorized(error: "Unauthorized")
    render_error(error: error, status: :unauthorized)
  end

  def determine_serializer(data)
    return custom_serializer_class if respond_to?(:custom_serializer_class, true)

    if data.is_a?(ActiveRecord::Base)
      serializer_for_class(data.class)
    elsif data.is_a?(Array) && data.first.is_a?(ActiveRecord::Base)
      serializer_for_class(data.first.class)
    elsif data.is_a?(ActiveRecord::Relation)
      serializer_for_class(data.klass)
    end
  end

  def serializer_for_class(klass)
    "#{klass.name}Serializer".constantize
  rescue NameError
    ApplicationSerializer
  end
end
