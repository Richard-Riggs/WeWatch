class SpaController < ApplicationController
  allow_unauthenticated_access
  # The Dockerfile moves the built index.html here, out of public/ and its long-lived cache headers.
  INDEX_PATH = Rails.root.join("app/views/spa/index.html")

  def show
    response.headers["Cache-Control"] = "no-cache"
    send_file INDEX_PATH, type: "text/html", disposition: "inline"
  end
end
