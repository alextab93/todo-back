Rails.application.routes.draw do
  get "up" => "health#show", as: :rails_health_check
  resources :todos, only: %i[index show create update destroy]
end
