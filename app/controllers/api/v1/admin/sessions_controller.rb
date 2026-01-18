module Api
  module V1
    module Admin
      class SessionsController < Api::V1::Admin::BaseController
        skip_before_action :require_admin!, only: [:create]
        
        # Skip automatic model inference from Common concern
        def set_clazz; end

        def create
          admin = ::Admin.find_by(email: params[:email])

          if admin&.authenticate(params[:password])
            if admin.active?
              admin.regenerate_api_token!
              
              render_success(
                data: {
                  token: admin.api_token,
                  admin: admin
                },
                serializer_options: {}, 
                status: :ok
              )
            else
              render_error(error: "Account is inactive", status: :unauthorized)
            end
          else
            render_error(error: "Invalid email or password", status: :unauthorized)
          end
        end
      end
    end
  end
end
