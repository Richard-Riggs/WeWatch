require "test_helper"

class MovieListPolicyTest < ActiveSupport::TestCase
  setup do
    @list = movie_lists(:one)
  end

  test "the owner can view, rename and delete their list" do
    policy = MovieListPolicy.new(users(:one), @list)
    assert policy.show?
    assert policy.update?
    assert policy.destroy?
  end

  test "another user can't view, rename or delete the list" do
    policy = MovieListPolicy.new(users(:two), @list)
    assert_not policy.show?
    assert_not policy.update?
    assert_not policy.destroy?
  end

  test "only a signed-in user can create a list" do
    assert MovieListPolicy.new(users(:one), MovieList).create?
    assert_not MovieListPolicy.new(nil, MovieList).create?
  end

  test "scope includes only the user's own lists" do
    other = MovieList.create!(user: users(:two), name: "Not yours")

    lists = MovieListPolicy::Scope.new(users(:one), MovieList).resolve

    assert_includes(lists, @list)
    assert_not_includes(lists, other)
  end
end
