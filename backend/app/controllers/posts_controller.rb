class PostsController < ApplicationController
  def index
    posts = Post.includes(:photos)

    render json: posts, include: :photos
  end

  def show
    post_id = params[:id]
    post = Post.includes(:photos).find(post_id)

    render json: post, include: :photos
  end
end
