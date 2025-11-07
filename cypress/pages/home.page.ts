import { BasePage } from "./base.page"

export class HomePage extends BasePage {
  constructor() {
    super("http://localhost:3000", "body")
  }

  // Navigation
  go() {
    return this.visit("/")
  }

  // Selectors (data-test based)
  heroHeading() {
    return this.getByData("hero-heading")
  }

  featureStat(index: number) {
    return cy.get("dt").eq(index)
  }

  courseCard(index: number) {
    return this.getByData(`course-${index}`)
  }

  courseStartLink(index: number) {
    return this.courseCard(index).find("a").contains("Get started")
  }
  checkCourseComplete(index:number){
    cy.getByData(`course-${index}`).find('[data-test= "lesson-upcoming-2"]').should('not.exist')
    return this.getByData(`course-${index}`).find('[data-test= "lesson-complete-2"]').should('exist')
  }
}
