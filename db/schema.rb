# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_01_02_082803) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "active_storage_attachments", force: :cascade do |t|
    t.bigint "blob_id", null: false
    t.datetime "created_at", null: false
    t.string "name", null: false
    t.bigint "record_id", null: false
    t.string "record_type", null: false
    t.index ["blob_id"], name: "index_active_storage_attachments_on_blob_id"
    t.index ["record_type", "record_id", "name", "blob_id"], name: "index_active_storage_attachments_uniqueness", unique: true
  end

  create_table "active_storage_blobs", force: :cascade do |t|
    t.bigint "byte_size", null: false
    t.string "checksum"
    t.string "content_type"
    t.datetime "created_at", null: false
    t.string "filename", null: false
    t.string "key", null: false
    t.text "metadata"
    t.string "service_name", null: false
    t.index ["key"], name: "index_active_storage_blobs_on_key", unique: true
  end

  create_table "active_storage_variant_records", force: :cascade do |t|
    t.bigint "blob_id", null: false
    t.string "variation_digest", null: false
    t.index ["blob_id", "variation_digest"], name: "index_active_storage_variant_records_uniqueness", unique: true
  end

  create_table "admins", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.boolean "active", default: true
    t.string "api_token"
    t.datetime "created_at", null: false
    t.string "email", null: false
    t.string "name"
    t.string "password_digest"
    t.integer "role", default: 0
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_admins_on_email", unique: true
  end

  create_table "branches", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.boolean "active", default: true
    t.string "address", null: false
    t.datetime "created_at", null: false
    t.string "name", null: false
    t.string "phone"
    t.integer "sort_order", default: 0
    t.datetime "updated_at", null: false
    t.index ["active"], name: "index_branches_on_active"
    t.index ["sort_order"], name: "index_branches_on_sort_order"
  end

  create_table "clubs", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.boolean "active", default: true
    t.string "country"
    t.datetime "created_at", null: false
    t.string "league"
    t.string "name", null: false
    t.datetime "updated_at", null: false
    t.index ["active"], name: "index_clubs_on_active"
    t.index ["league"], name: "index_clubs_on_league"
    t.index ["name"], name: "index_clubs_on_name", unique: true
  end

  create_table "giveaways", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.text "admin_notes"
    t.datetime "created_at", null: false
    t.uuid "created_by_admin_id"
    t.uuid "product_id"
    t.integer "quantity", default: 1
    t.text "reason"
    t.string "recipient_contact"
    t.string "recipient_name"
    t.string "size", null: false
    t.string "status", default: "pending"
    t.datetime "updated_at", null: false
    t.index ["created_by_admin_id"], name: "idx_giveaways_created_by_admin_id"
    t.index ["created_by_admin_id"], name: "index_giveaways_on_created_by_admin_id"
    t.index ["product_id"], name: "idx_giveaways_product_id"
    t.index ["product_id"], name: "index_giveaways_on_product_id"
    t.index ["status"], name: "idx_giveaways_status"
  end

  create_table "inventory_records", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.uuid "branch_id"
    t.datetime "created_at", null: false
    t.uuid "product_id", null: false
    t.integer "quantity", default: 0
    t.string "size", null: false
    t.datetime "updated_at", null: false
    t.index ["branch_id"], name: "index_inventory_records_on_branch_id"
    t.index ["product_id", "branch_id", "size"], name: "index_inventory_records_on_product_id_and_branch_id_and_size", unique: true
    t.index ["product_id", "size"], name: "index_inventory_records_on_product_id_and_size", unique: true
    t.index ["product_id"], name: "index_inventory_records_on_product_id"
  end

  create_table "inventory_transactions", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.uuid "branch_id"
    t.datetime "created_at", null: false
    t.uuid "product_id"
    t.integer "quantity", null: false
    t.string "size", null: false
    t.bigint "source_id"
    t.string "source_type"
    t.datetime "updated_at", null: false
    t.index ["branch_id"], name: "idx_inventory_transactions_branch_id"
    t.index ["branch_id"], name: "index_inventory_transactions_on_branch_id"
    t.index ["product_id"], name: "idx_inventory_transactions_product_id"
    t.index ["product_id"], name: "index_inventory_transactions_on_product_id"
    t.index ["source_type", "source_id"], name: "idx_inventory_transactions_source"
    t.index ["source_type", "source_id"], name: "index_inventory_transactions_on_source"
  end

  create_table "kit_categories", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.datetime "created_at", null: false
    t.boolean "has_kit_types", default: true
    t.string "name", null: false
    t.integer "sort_order", default: 0
    t.datetime "updated_at", null: false
    t.index ["name"], name: "index_kit_categories_on_name", unique: true
    t.index ["sort_order"], name: "index_kit_categories_on_sort_order"
  end

  create_table "kit_types", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.datetime "created_at", null: false
    t.uuid "kit_category_id", null: false
    t.string "name", null: false
    t.integer "sort_order", default: 0
    t.datetime "updated_at", null: false
    t.index ["kit_category_id", "name"], name: "index_kit_types_on_kit_category_id_and_name", unique: true
    t.index ["kit_category_id"], name: "index_kit_types_on_kit_category_id"
    t.index ["sort_order"], name: "index_kit_types_on_sort_order"
  end

  create_table "magic_links", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.uuid "admin_id", null: false
    t.datetime "created_at", null: false
    t.datetime "expires_at", null: false
    t.string "ip_address"
    t.string "token", null: false
    t.datetime "updated_at", null: false
    t.boolean "used", default: false
    t.string "user_agent"
    t.index ["admin_id"], name: "index_magic_links_on_admin_id"
    t.index ["token"], name: "index_magic_links_on_token", unique: true
    t.index ["used"], name: "index_magic_links_on_used"
  end

  create_table "order_items", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "customization_name"
    t.string "customization_number"
    t.integer "customization_price", default: 0
    t.integer "line_total", null: false
    t.uuid "order_id", null: false
    t.uuid "product_id"
    t.jsonb "product_snapshot", null: false
    t.integer "quantity", default: 1, null: false
    t.string "size", null: false
    t.integer "unit_price", null: false
    t.datetime "updated_at", null: false
    t.index ["order_id"], name: "index_order_items_on_order_id"
    t.index ["product_id"], name: "index_order_items_on_product_id"
  end

  create_table "order_statuses", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.datetime "created_at", null: false
    t.uuid "creator_id"
    t.uuid "order_id", null: false
    t.string "status", null: false
    t.datetime "updated_at", null: false
    t.index ["order_id", "status"], name: "index_order_statuses_on_order_id_and_status", unique: true
    t.index ["order_id"], name: "index_order_statuses_on_order_id"
    t.index ["status"], name: "index_order_statuses_on_status"
  end

  create_table "orders", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.string "area"
    t.uuid "branch_id"
    t.datetime "created_at", null: false
    t.string "customer_name", null: false
    t.string "customer_phone", null: false
    t.integer "delivery_fee", default: 0
    t.string "delivery_method", default: "delivery", null: false
    t.text "delivery_notes"
    t.string "email"
    t.string "house_number"
    t.string "landmark"
    t.string "payment_method", default: "cod"
    t.string "payment_reference"
    t.string "payment_status", default: "pending"
    t.integer "subtotal", null: false
    t.integer "total", null: false
    t.string "tracking_code", null: false
    t.datetime "updated_at", null: false
    t.index ["branch_id"], name: "index_orders_on_branch_id"
    t.index ["delivery_method"], name: "index_orders_on_delivery_method"
    t.index ["payment_status"], name: "index_orders_on_payment_status"
    t.index ["tracking_code"], name: "index_orders_on_tracking_code", unique: true
  end

  create_table "product_badges", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.string "badge_type", null: false
    t.datetime "created_at", null: false
    t.uuid "product_id", null: false
    t.datetime "updated_at", null: false
    t.index ["badge_type"], name: "index_product_badges_on_badge_type"
    t.index ["product_id", "badge_type"], name: "index_product_badges_on_product_id_and_badge_type", unique: true
    t.index ["product_id"], name: "index_product_badges_on_product_id"
  end

  create_table "product_categories", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.string "age_group"
    t.datetime "created_at", null: false
    t.string "name", null: false
    t.string "product_type"
    t.integer "sort_order", default: 0
    t.datetime "updated_at", null: false
    t.index ["age_group"], name: "index_product_categories_on_age_group"
    t.index ["name"], name: "index_product_categories_on_name", unique: true
    t.index ["product_type"], name: "index_product_categories_on_product_type"
  end

  create_table "products", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.boolean "active", default: true
    t.uuid "club_id"
    t.datetime "created_at", null: false
    t.integer "customization_price", default: 50000
    t.text "description"
    t.uuid "kit_category_id"
    t.uuid "kit_type_id"
    t.string "name", null: false
    t.integer "price", null: false
    t.uuid "product_category_id"
    t.uuid "season_id"
    t.datetime "updated_at", null: false
    t.index ["club_id"], name: "index_products_on_club_id"
    t.index ["kit_category_id"], name: "index_products_on_kit_category_id"
    t.index ["kit_type_id"], name: "index_products_on_kit_type_id"
    t.index ["product_category_id"], name: "index_products_on_product_category_id"
    t.index ["season_id"], name: "index_products_on_season_id"
  end

  create_table "seasons", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.boolean "active", default: true
    t.datetime "created_at", null: false
    t.string "name", null: false
    t.integer "sort_order", default: 0
    t.datetime "updated_at", null: false
    t.index ["name"], name: "index_seasons_on_name", unique: true
    t.index ["sort_order"], name: "index_seasons_on_sort_order"
  end

  create_table "stock_transfers", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.datetime "created_at", null: false
    t.uuid "created_by_admin_id"
    t.uuid "from_branch_id"
    t.text "notes"
    t.uuid "product_id"
    t.integer "quantity", null: false
    t.string "size", null: false
    t.uuid "to_branch_id"
    t.datetime "updated_at", null: false
    t.index ["created_by_admin_id"], name: "idx_stock_transfers_created_by_admin_id"
    t.index ["created_by_admin_id"], name: "index_stock_transfers_on_created_by_admin_id"
    t.index ["from_branch_id"], name: "idx_stock_transfers_from_branch_id"
    t.index ["from_branch_id"], name: "index_stock_transfers_on_from_branch_id"
    t.index ["product_id"], name: "idx_stock_transfers_product_id"
    t.index ["product_id"], name: "index_stock_transfers_on_product_id"
    t.index ["to_branch_id"], name: "idx_stock_transfers_to_branch_id"
    t.index ["to_branch_id"], name: "index_stock_transfers_on_to_branch_id"
  end

  create_table "user_sessions", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.datetime "created_at", null: false
    t.datetime "expires_at", null: false
    t.datetime "last_used_at"
    t.string "token_digest", null: false
    t.datetime "updated_at", null: false
    t.uuid "user_id", null: false
    t.index ["expires_at"], name: "index_user_sessions_on_expires_at"
    t.index ["token_digest"], name: "index_user_sessions_on_token_digest", unique: true
    t.index ["user_id"], name: "index_user_sessions_on_user_id"
  end

  create_table "users", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.boolean "active", default: true, null: false
    t.datetime "created_at", null: false
    t.string "email"
    t.string "first_name", null: false
    t.string "last_name"
    t.string "phone_number"
    t.string "phone_verification_method", default: "telegram_bot"
    t.datetime "phone_verified_at", precision: nil
    t.string "photo_url"
    t.integer "store_credit_balance", default: 0, null: false
    t.string "telegram_chat_id"
    t.string "telegram_id", null: false
    t.datetime "updated_at", null: false
    t.string "username"
    t.index ["active"], name: "index_users_on_active"
    t.index ["email"], name: "index_users_on_email"
    t.index ["phone_number"], name: "index_users_on_phone_number"
    t.index ["telegram_chat_id"], name: "index_users_on_telegram_chat_id"
    t.index ["telegram_id"], name: "index_users_on_telegram_id", unique: true
  end

  add_foreign_key "active_storage_attachments", "active_storage_blobs", column: "blob_id"
  add_foreign_key "active_storage_variant_records", "active_storage_blobs", column: "blob_id"
  add_foreign_key "giveaways", "admins", column: "created_by_admin_id"
  add_foreign_key "giveaways", "products"
  add_foreign_key "inventory_records", "branches"
  add_foreign_key "inventory_transactions", "branches"
  add_foreign_key "inventory_transactions", "products"
  add_foreign_key "kit_types", "kit_categories"
  add_foreign_key "products", "clubs"
  add_foreign_key "products", "kit_categories"
  add_foreign_key "products", "kit_types"
  add_foreign_key "products", "product_categories"
  add_foreign_key "products", "seasons"
  add_foreign_key "stock_transfers", "admins", column: "created_by_admin_id"
  add_foreign_key "stock_transfers", "branches", column: "from_branch_id"
  add_foreign_key "stock_transfers", "branches", column: "to_branch_id"
  add_foreign_key "stock_transfers", "products"
  add_foreign_key "user_sessions", "users"
end
