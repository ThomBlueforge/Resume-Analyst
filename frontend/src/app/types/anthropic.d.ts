// Type declarations for the "anthropic" package
declare module "anthropic" {
  export default class Anthropic {
    constructor(options: { apiKey: string })

    messages: {
      create(params: {
        model: string
        max_tokens: number
        messages: Array<{
          role: string
          content: string
        }>
      }): Promise<{
        content: Array<{
          text: string
          type: string
        }>
      }>
    }
  }
}
