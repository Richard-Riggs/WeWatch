class CreateMovies < ActiveRecord::Migration[8.1]
  def change
    create_table :movies do |t|
      t.bigint :tmdb_id, null: false
      t.jsonb :details, null: false

      t.timestamps
    end
    add_index :movies, :tmdb_id, unique: true
  end
end
