class CreateMovieLists < ActiveRecord::Migration[8.1]
  def change
    create_table :movie_lists do |t|
      t.references :user, null: false, foreign_key: true
      t.string :name, null: false

      t.timestamps
    end
  end
end
