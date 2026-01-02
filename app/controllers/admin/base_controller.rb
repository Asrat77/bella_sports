class Admin::BaseController < ApplicationController
  before_action :require_admin

  private

  def require_admin
    unless session[:admin_id] && Admin.active.exists?(id: session[:admin_id])
      redirect_to new_admin_session_path
    end
  end

  def current_admin
    @current_admin ||= Admin.find_by(id: session[:admin_id]) if session[:admin_id]
  end

  def require_super_admin
    unless current_admin&.super_admin?
      redirect_to admin_root_path, alert: "Access denied"
    end
  end
end
