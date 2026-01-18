Rails.application.routes.draw do
  # Health check
  get "up" => "rails/health#show", :as => :rails_health_check

  # Public API
  namespace :api do
    namespace :v1 do
      get "profile/update"
      resources :products, only: [ :index, :show ] do
        collection do
          get :search
          get :categories
        end
      end

      resources :orders, only: [ :create, :show ] do
        collection do
          get "track/:tracking_code", to: "orders#track", as: :track
        end
      end

      resources :branches, only: [ :index ]

      # User Authentication
      namespace :auth do
        post :telegram_callback
        get :me
      end

      # Telegram Bot Webhook
      resources :telegram_webhooks, only: [ :create ]

      # Admin API
      namespace :admin do
        post "auth/login", to: "sessions#create"
        resources :products do
          collection do
            get :form_options
          end
        end
        resources :orders, only: [ :index, :show ] do
          member do
            patch :update_status
          end
        end
        resources :inventory, only: [] do
          collection do
            get :stock_transfers
            post :create_stock_transfer
            get :inventory_records
            get :giveaways
            post :create_giveaway
          end
        end
      end
    end
  end

  # Admin Panel
  namespace :admin do
    # Admin authentication
    resource :session, only: [ :new, :create, :destroy ]

    root to: "admins#index"

    # Admin management (Super Admin only)
    resources :admins

    # Protected admin routes
    resources :products
    resources :orders do
      resource :status, only: [ :create ]
    end
    resources :branches
  end
end
