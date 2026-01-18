class Api::V1::Admin::OrdersController < Api::V1::Admin::BaseController
  def index
    data = Order.includes(order_items: {}, order_status: {}, branch: {}).recent

    super do
      data
    end
  end

  def show
    @obj = Order.includes(order_items: {}, order_status: {}, branch: {}).find(params[:id])
    render_success(data: @obj, serializer_options: {})
  end

  def update_status
    order = Order.find(params[:id])
    status = order.status
    new_status = params[:status]

    if order.can_update_status?(new_status, current_admin)
      order.update_status!(new_status, creator: current_admin)
      render_success(data: order, serializer_options: {})
    else
      render_error(error: "Cannot update status #{status} to #{new_status}", status: :unprocessable_entity)
    end
  end
end
