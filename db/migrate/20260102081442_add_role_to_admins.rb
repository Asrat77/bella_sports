class AddRoleToAdmins < ActiveRecord::Migration[8.1]
  def change
    add_column :admins, :role, :integer, default: 0
  end
end
