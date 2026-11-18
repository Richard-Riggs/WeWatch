require "test_helper"

class UserTest < ActiveSupport::TestCase
  test "downcases and strips email_address" do
    user = User.new(email_address: " DOWNCASED@EXAMPLE.COM ")
    assert_equal("downcased@example.com", user.email_address)
  end

  test "requires a valid, unique email address" do
    assert_not User.new(email_address: "not-an-email", password: "password").valid?
    assert_not User.new(email_address: users(:one).email_address, password: "password").valid?
  end

  test "requires a password of at least 8 characters" do
    user = User.new(email_address: "new@example.com", password: "short")
    assert_not user.valid?
    assert user.errors.of_kind?(:password, :too_short)
  end
end
