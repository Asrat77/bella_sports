class Admin::SessionsController < ApplicationController
  def new
  end

  def create
    admin = Admin.active.find_by(email: params[:email])

    if admin&.authenticate(params[:password])
      session[:admin_id] = admin.id
      admin.regenerate_api_token! # Generate new token on login
      redirect_to admin_root_path, notice: "Logged in successfully. API Token: #{admin.api_token}"
    else
      flash.now[:alert] = "Invalid email or password"
      render :new, status: :unprocessable_entity
    end
  end

  def destroy
    session[:admin_id] = nil
    redirect_to new_admin_session_path, notice: "Logged out successfully"
  end
end
