

class PropertiesController < ApplicationController
  def index
    properties = Property.all

    render json: properties
  end

  def show
    property_id = params[:id]
    property = Property.find(property_id)

    render json: post
  end
end