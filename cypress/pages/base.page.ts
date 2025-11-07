export class BasePage {
  protected readonly baseUrl: string
  protected readonly rootSelector?: string

  constructor(baseUrl = "http://localhost:3000", rootSelector?: string) {
    this.baseUrl = baseUrl
    this.rootSelector = rootSelector
  }

  // Navigate to a path relative to baseUrl
  visit(path = "") {
    cy.visit(`${this.baseUrl}${path}`)
    return this
  }

  // Scope actions within a root element if provided
  within(fn: () => void) {
    if (this.rootSelector) {
      cy.get(this.rootSelector).within(fn)
    } else {
      fn()
    }
    return this
  }

  // Selector helpers aligned with custom command
  getByData(attr: string) {
    return cy.getByData(attr)
  }

  // Generic helpers for common patterns
  el(selector: string) {
    return cy.get(selector)
  }

  assertPath(pathname: string) {
    cy.location("pathname").should("equal", pathname)
    return this
  }
}
