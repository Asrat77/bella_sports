class Api::V1::BranchesController < Api::V1::BaseController
  def index
    super do
      data = @clazz.active.ordered
    end
  end

  private

  def model_params
    params.expect(branch: [ :name, :address, :phone, :active, :sort_order ]).permit!
  end
end
