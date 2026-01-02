class AddApiTokenToAdmins < ActiveRecord::Migration[8.1]
  def change
    add_column :admins, :api_token, :string
  end
end
