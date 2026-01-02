module Filterable
  extend ActiveSupport::Concern

  private

  def filter_records(data)
    # Club filter
    data = data.where(club_id: params[:club_id]) if params[:club_id].present?

    # Season filter
    data = data.where(season_id: params[:season_id]) if params[:season_id].present?

    # Kit category filter
    data = data.where(kit_category_id: params[:kit_category_id]) if params[:kit_category_id].present?

    # Kit type filter
    data = data.where(kit_type_id: params[:kit_type_id]) if params[:kit_type_id].present?

    # Product category filter
    data = data.where(product_category_id: params[:product_category_id]) if params[:product_category_id].present?

    # Search query (pg_search)
    data = data.search(params[:q]) if params[:q].present? && data.respond_to?(:search)

    # Status filter
    data = data.where(status: params[:status]) if params[:status].present?

    # Date range filter
    if params[:start_date].present? && params[:end_date].present?
      data = data.where(created_at: params[:start_date]..params[:end_date])
    end

    # Payment status filter
    data = data.where(payment_status: params[:payment_status]) if params[:payment_status].present?

    data
  end
end
