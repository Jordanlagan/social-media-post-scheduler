require "bundler/setup"
require "openai"

class Property < ApplicationRecord
  after_create :generate_ai_description

  validates :name, presence: true

  has_many :posts, dependent: :destroy

  def generate_ai_description
    prompt = "Generate an appropriate description for a property based on the following property attributes: #{attributes}"

    openai = OpenAI::Client.new(
      api_key: ""
    )

    chat_completion = openai.chat.completions.create(messages: [{role: "user", content: prompt}], model: "gpt-4o")
    puts chat_completion

    self.description = chat_completion.choices[0][:message][:content]

    save!
  end
end