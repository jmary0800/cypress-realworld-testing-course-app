import { BasePage } from "./base.page"

export class CoursePage extends BasePage {
  constructor() {
    super("http://localhost:3000")
  }
  // Generic assertions for any course/lesson
  assertOnCourseRoot(courseSlug: string) {
    return this.assertPath(`/${courseSlug}`)
  }

  assertOnCourseLesson(courseSlug: string, lessonSlug: string) {
    return this.assertPath(`/${courseSlug}/${lessonSlug}`)
  }

  // Selectors
  nextLessonButton() {
    return this.getByData("next-lesson-button")
  }

  challengeAnswer(index: number) {
    return this.getByData(`challenge-answer-${index}`)
  }

  // Actions
  goToCourseFromHome(index: number) {
    // helper to click the "Get started" link on a given course card
    this.getByData(`course-${index}`).find("a").contains("Get started").click()
    return this
  }

  // Alias for readability in multi-course specs
  startFromHomeCard(index: number) {
    return this.goToCourseFromHome(index)
  }

  proceedToNextLesson() {
    this.nextLessonButton().find('a').should('exist').click()
    return this
  }

  
}
