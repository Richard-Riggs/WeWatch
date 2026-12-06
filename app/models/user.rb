class User < ApplicationRecord
  has_secure_password
  has_many :sessions, dependent: :destroy
  has_many :movie_lists, dependent: :destroy

  normalizes :email_address, with: ->(e) { e.strip.downcase }

  validates :email_address, presence: true, uniqueness: true,
    format: { with: URI::MailTo::EMAIL_REGEXP }
  # has_secure_password already requires a password on create and caps it at 72 bytes.
  validates :password, length: { minimum: 8 }, allow_nil: true
  # Assigning "" to password is silently ignored, so a reset must check presence itself.
  validates :password, presence: true, on: :password_reset
end
