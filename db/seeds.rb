# Bella Sports Database Seeds
# Run with: bin/rails db:seed

puts "🌱 Seeding Bella Sports database..."

# Create super admin user
Admin.find_or_create_by!(email: "admin@bellasports.com") do |a|
  a.name = "Bella Sports Super Admin"
  a.role = :super_admin
  a.password = "bellasports2024"  # In production, use environment variables
  a.active = true
end

# Create regular admin user
admin = Admin.find_or_create_by!(email: "manager@bellasports.com") do |a|
  a.name = "Bella Sports Manager"
  a.role = :admin
  a.password = "manager2024"  # In production, use environment variables
  a.active = true
end

# Set password separately if it's a new record
if admin.new_record? || admin.password_digest.blank?
  admin.password = "bellasports2024"  # In production, use environment variables
  admin.save!
end
puts "✓ Created admin: #{admin.email}"

# Create branches with operational naming
branches_data = [
  { name: "STORE", address: "Main Warehouse", phone: "+251...", sort_order: 0, active: true },
  { name: "BOLE", address: "Bole Branch", phone: "+251...", sort_order: 1, active: true },
  { name: "GAZEBO", address: "Gazebo Branch", phone: "+251...", sort_order: 2, active: true },
  { name: "22", address: "22 Branch", phone: "+251...", sort_order: 3, active: true }
]

branches = branches_data.map do |branch_data|
  Branch.find_or_create_by!(name: branch_data[:name]) do |branch|
    branch.address = branch_data[:address]
    branch.phone = branch_data[:phone]
    branch.active = branch_data[:active]
    branch.sort_order = branch_data[:sort_order]
  end
end
puts "✓ Created #{branches.size} branches"

# Create Seasons
seasons_data = [
  { name: "25/26", sort_order: 0 },
  { name: "24/25", sort_order: 1 },
  { name: "23/24", sort_order: 2 },
  { name: "RETRO", sort_order: 3 }
]

seasons = seasons_data.map do |season_data|
  Season.find_or_create_by!(name: season_data[:name]) do |season|
    season.sort_order = season_data[:sort_order]
    season.active = true
  end
end
puts "✓ Created #{seasons.size} seasons"

# Create Kit Categories
kit_categories_data = [
  { name: "FAN", has_kit_types: true, sort_order: 0 },
  { name: "CLUB", has_kit_types: true, sort_order: 1 },
  { name: "RETRO", has_kit_types: false, sort_order: 2 }
]

kit_categories = kit_categories_data.map do |cat_data|
  KitCategory.find_or_create_by!(name: cat_data[:name]) do |cat|
    cat.has_kit_types = cat_data[:has_kit_types]
    cat.sort_order = cat_data[:sort_order]
  end
end
puts "✓ Created #{kit_categories.size} kit categories"

# Create Kit Types (for FAN and CLUB only)
kit_types_data = [
  { kit_category_name: "FAN", name: "HOME", sort_order: 0 },
  { kit_category_name: "FAN", name: "AWAY", sort_order: 1 },
  { kit_category_name: "FAN", name: "3RD", sort_order: 2 },
  { kit_category_name: "CLUB", name: "HOME", sort_order: 0 },
  { kit_category_name: "CLUB", name: "AWAY", sort_order: 1 },
  { kit_category_name: "CLUB", name: "3RD", sort_order: 2 }
]

kit_types = kit_types_data.map do |type_data|
  kit_category = KitCategory.find_by!(name: type_data[:kit_category_name])
  KitType.find_or_create_by!(kit_category: kit_category, name: type_data[:name]) do |type|
    type.sort_order = type_data[:sort_order]
  end
end
puts "✓ Created #{kit_types.size} kit types"

# Create Product Categories
product_categories_data = [
  { name: "ADULT JERSEY", age_group: "ADULT", product_type: "JERSEY", sort_order: 0 },
  { name: "KIDS JERSEY", age_group: "KIDS", product_type: "JERSEY", sort_order: 1 },
  { name: "SWEATPANT", age_group: "ADULT", product_type: "SWEATPANT", sort_order: 2 },
  { name: "SHORTS", age_group: "ADULT", product_type: "SHORTS", sort_order: 3 },
  { name: "SCARF", age_group: "ADULT", product_type: "SCARF", sort_order: 4 },
  { name: "BOOTS", age_group: "ADULT", product_type: "FOOTWEAR", sort_order: 5 }
]

product_categories = product_categories_data.map do |cat_data|
  ProductCategory.find_or_create_by!(name: cat_data[:name]) do |cat|
    cat.age_group = cat_data[:age_group]
    cat.product_type = cat_data[:product_type]
    cat.sort_order = cat_data[:sort_order]
  end
end
puts "✓ Created #{product_categories.size} product categories"

# Create Clubs
clubs_data = [
  { name: "ARSENAL", league: "EPL", country: "ENGLAND" },
  { name: "MAN. UTD", league: "EPL", country: "ENGLAND" },
  { name: "LIVERPOOL", league: "EPL", country: "ENGLAND" },
  { name: "MAN.CITY", league: "EPL", country: "ENGLAND" },
  { name: "CHELSEA", league: "EPL", country: "ENGLAND" },
  { name: "TOTTENHAM", league: "EPL", country: "ENGLAND" },
  { name: "ASTON VILLA", league: "EPL", country: "ENGLAND" },
  { name: "BARCELONA", league: "LALIGA", country: "SPAIN" },
  { name: "REAL M", league: "LALIGA", country: "SPAIN" },
  { name: "A.BILBAO", league: "LALIGA", country: "SPAIN" },
  { name: "BAYER M", league: "BUNDESLIGA", country: "GERMANY" },
  { name: "PSG", league: "LIGUE 1", country: "FRANCE" },
  { name: "NAPOLI", league: "SERIA", country: "ITALY" },
  { name: "MIAMI", league: "MLS", country: "USA" },
  { name: "AL NASSIR", league: "SAUDI", country: "SAUDI ARABIA" },
  { name: "ARGENTINA", league: "COUNTRY", country: "ARGENTINA" },
  { name: "PORTUGAL", league: "COUNTRY", country: "PORTUGAL" }
]

clubs = clubs_data.map do |club_data|
  Club.find_or_create_by!(name: club_data[:name]) do |club|
    club.league = club_data[:league]
    club.country = club_data[:country]
    club.active = true
  end
end
puts "✓ Created #{clubs.size} clubs"

# Create a Sample Product
club = Club.find_by(name: "MAN. UTD")
season = Season.find_by(name: "24/25")
kit_category = KitCategory.find_by(name: "FAN")
kit_type = KitType.find_by(name: "HOME")
product_category = ProductCategory.find_by(name: "ADULT JERSEY")

if club && season && kit_category && product_category
  product = Product.find_or_create_by!(name: "Man Utd Home 24/25 User Test") do |p|
    p.club = club
    p.season = season
    p.kit_category = kit_category
    p.kit_type = kit_type
    p.product_category = product_category
    p.price = 350000 # 3500.00 ETB
    p.customization_price = 50000 # 500.00 ETB
    p.description = "Authentic home jersey for the 24/25 season."
    p.active = true
  end

  # Create stock levels (InventoryRecords)
  # Assign to Main Warehouse (STORE)
  main_branch = Branch.find_by(name: "STORE")

  ["S", "M", "L", "XL"].each do |size|
    InventoryRecord.find_or_create_by!(product: product, size: size, branch: main_branch) do |ir|
      ir.quantity = 20
      # ir.min_threshold = 5 # InventoryRecord doesn't seem to have min_threshold based on file view, so omitting
    end
  end

  puts "✓ Created sample product: #{product.name} with stock"
else
  puts "⚠️ Skipped creating sample product due to missing dependencies"
end

puts ""
puts "🎉 Database seeded successfully!"
puts ""
puts "📊 Summary:"
puts "  • Admin: #{admin.email}"
puts "  • Branches: #{branches.size}"
puts "  • Seasons: #{seasons.size}"
puts "  • Kit Categories: #{kit_categories.size}"
puts "  • Kit Types: #{kit_types.size}"
puts "  • Product Categories: #{product_categories.size}"
puts "  • Clubs: #{clubs.size}"
if defined?(product) && product
  puts "  • Products: 1"
end
puts ""
puts "🚀 Ready to test the API!"
