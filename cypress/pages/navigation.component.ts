export class NavigationComponent {
  private readonly root: string

  constructor(root = "nav") {
    this.root = root
  }

  link(label: string) {
    return cy.get(`${this.root} a`).contains(label)
  }

  clickLink(label: string) {
    this.link(label).click()
  }
}

