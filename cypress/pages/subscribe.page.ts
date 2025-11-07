import { BasePage } from "./base.page"

export class SubscribePage extends BasePage {
  constructor() {
    super("http://localhost:3000")
  }

  // Navigate directly to subscribe route (root hosts the form)
  go() {
    return this.visit("/")
  }

  // Selectors via data-test
  emailField() {
    return this.getByData("email-input")
  }

  submitButton() {
    return this.getByData("submit-button")
  }

  successMessage() {
    return this.getByData("success-message")
  }

  serverError() {
    return this.getByData("server-error-message")
  }

  // Actions
  fillEmail(email: string) {
    this.emailField().clear().type(email)
    return this
  }

  submit() {
    this.submitButton().click()
    return this
  }
}
