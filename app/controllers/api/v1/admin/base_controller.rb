class Api::V1::Admin::BaseController < Api::V1::BaseController
  before_action :require_admin!

  private

  def require_admin!
    token = request.headers["Authorization"]&.sub(/^Bearer /, "")
    @current_admin = Admin.active.find_by(api_token: token)

    head :unauthorized unless @current_admin
  end

  attr_reader :current_admin

  def custom_serializer_class
    return unless @clazz

    base_klass_name = @clazz.name.split("::").last
    "#{base_klass_name}Serializer".constantize
  rescue NameError
    nil
  end
end
