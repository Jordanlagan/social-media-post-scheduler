class PostsController < ApplicationController
  def index
    posts = Post.all

    render json: posts
  end

  def show
    post_id = params[:id]
    post = Post.find(post_id)

    render json: post
  end
end
