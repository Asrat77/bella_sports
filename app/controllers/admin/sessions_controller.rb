class Admin::SessionsController < ApplicationController
  def new
  end

  def create
    admin = Admin.active.find_by(email: params[:email])

    if admin&.authenticate(params[:password])
      # session[:admin_id] = admin.id # Not needed for stateless API
      admin.regenerate_api_token! # Generate new token on login
      
      render json: {
        token: admin.api_token,
        admin: {
          id: admin.id,
          email: admin.email,
          name: admin.name,
          role: admin.role
        }
      }, status: :ok
    else
      render json: { error: "Invalid email or password" }, status: :unauthorized
    end
  end

  def destroy
    session[:admin_id] = nil
    redirect_to new_admin_session_path, notice: "Logged out successfully"
  end
end
