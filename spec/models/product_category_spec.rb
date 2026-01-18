require 'rails_helper'

RSpec.describe ProductCategory, type: :model do
  describe "#valid_sizes" do
    let(:adult_sizes) { %w[S M L XL 2XL 3XL] }
    let(:kids_sizes) { %w[16 18 20 22 24 26 28] }
    let(:footwear_sizes) { %w[39 40 41 42 43 44 45] }
    let(:accessories_sizes) { %w[OneSize] }

    context "when product_type is FOOTWEAR" do
      let(:category) { ProductCategory.new(product_type: "FOOTWEAR", age_group: "ADULT") }

      it "returns footwear sizes" do
        expect(category.valid_sizes).to eq(footwear_sizes)
      end
    end

    context "when product_type is SCARF" do
      let(:category) { ProductCategory.new(product_type: "SCARF", age_group: "ADULT") }

      it "returns One Size" do
        expect(category.valid_sizes).to eq(accessories_sizes)
      end
    end

    context "when age_group is ADULT" do
        let(:category) { ProductCategory.new(product_type: "JERSEY", age_group: "ADULT") }

        it "returns adult sizes" do
            expect(category.valid_sizes).to eq(adult_sizes)
        end
    end

    context "when age_group is KIDS" do
      let(:category) { ProductCategory.new(product_type: "JERSEY", age_group: "KIDS") }

      it "returns kids sizes" do
        expect(category.valid_sizes).to eq(kids_sizes)
      end
    end
  end
end
