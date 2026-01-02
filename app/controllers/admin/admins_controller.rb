class Admin::AdminsController < Admin::BaseController
  before_action :set_admin, only: [ :show, :edit, :update, :destroy ]
  before_action :require_super_admin, only: [ :index, :new, :create, :destroy ]

  def index
    @admins = Admin.all
  end

  def show
  end

  def new
    @admin = Admin.new
  end

  def create
    @admin = Admin.new(admin_params)

    if @admin.save
      redirect_to admin_admins_path, notice: "Admin was successfully created."
    else
      render :new, status: :unprocessable_entity
    end
  end

  def update
    if @admin.update(admin_params)
      redirect_to admin_admin_path(@admin), notice: "Admin was successfully updated."
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @admin.destroy
    redirect_to admin_admins_path, notice: "Admin was successfully destroyed."
  end

  private

  def set_admin
    @admin = Admin.find(params[:id])
  end

  def admin_params
    params.require(:admin).permit(:name, :email, :password, :role, :active)
  end
end
