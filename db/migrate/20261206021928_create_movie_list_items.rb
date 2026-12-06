class CreateMovieListItems < ActiveRecord::Migration[8.1]
  def change
    create_table :movie_list_items do |t|
      t.references :movie_list, null: false, foreign_key: true, index: false
      t.references :movie, null: false, foreign_key: true

      t.timestamps
      t.index [ :movie_list_id, :movie_id ], unique: true
    end
  end
end
