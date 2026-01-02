class Api::V1::Admin::InventoryController < Api::V1::Admin::BaseController
  def stock_transfers
    transfers = StockTransfer.includes(:from_branch, :to_branch, :product).recent

    render_success(data: transfers, serializer_options: {})
  end

  def create_stock_transfer
    transfer = StockTransfer.new(stock_transfer_params)
    transfer.created_by_admin = current_admin

    if transfer.save
      # Update inventory
      InventoryTransaction.create!(
        product: transfer.product,
        branch: transfer.from_branch,
        quantity: -transfer.quantity,
        source: transfer
      )
      InventoryTransaction.create!(
        product: transfer.product,
        branch: transfer.to_branch,
        quantity: transfer.quantity,
        source: transfer
      )

      render_success(data: transfer, serializer_options: {}, status: :created)
    else
      render_error(errors: transfer.errors.full_messages, status: :unprocessable_entity)
    end
  end

  def inventory_records
    records = InventoryRecord.includes(:product, :branch).where(branch_id: params[:branch_id])

    render_success(data: records, serializer_options: {})
  end

  def giveaways
    giveaways = Giveaway.includes(:product).recent

    render_success(data: giveaways, serializer_options: {})
  end

  def create_giveaway
    giveaway = Giveaway.new(giveaway_params)
    giveaway.created_by_admin = current_admin

    if giveaway.save
      # Deduct from STORE branch
      store_branch = Branch.find_by(name: "STORE")
      InventoryTransaction.create!(
        product: giveaway.product,
        branch: store_branch,
        quantity: -giveaway.quantity,
        source: giveaway
      )

      render_success(data: giveaway, serializer_options: {}, status: :created)
    else
      render_error(errors: giveaway.errors.full_messages, status: :unprocessable_entity)
    end
  end

  private

  def stock_transfer_params
    params.expect(stock_transfer: [ :from_branch_id, :to_branch_id, :product_id, :size, :quantity, :notes ])
  end

  def giveaway_params
    params.expect(giveaway: [ :product_id, :size, :quantity, :recipient_name, :recipient_contact, :reason, :admin_notes ])
  end
end
