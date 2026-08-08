source "https://rubygems.org"

ruby ">= 3.3.0", "< 3.5"

gem "rails", "~> 8.0.2"
gem "pg", "~> 1.5"
gem "puma", ">= 5.0"
gem "bootsnap", require: false

group :development, :test do
  gem "debug", platforms: %i[mri windows], require: "debug/prelude"
end

group :test do
  gem "minitest-reporters"
end
