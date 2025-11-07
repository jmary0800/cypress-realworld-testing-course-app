import { HomePage, CoursePage } from "../pages"

const home = new HomePage()
const course = new CoursePage()

describe("User Journey", () => {
  beforeEach(() => {
    home.go()
  })

  it("a user can find a course and complete the course lessons", () => {
    course.goToCourseFromHome(2)
      .assertOnCourseRoot('cypress-fundamentals')

    course.nextLessonButton().click()
    course.assertOnCourseLesson("cypress-fundamentals","how-to-write-a-test")

    course.challengeAnswer(0).click()
    course.proceedToNextLesson()
    course.assertOnCourseLesson("cypress-fundamentals","cypress-runs-in-the-browser")

    course.challengeAnswer(1).click()
    course.nextLessonButton().should("not.be.visible")
    course.challengeAnswer(0).click()
    course.proceedToNextLesson()
    course.assertOnCourseLesson("cypress-fundamentals","command-chaining")

    course.challengeAnswer(1).click()
    course.nextLessonButton().should("not.be.visible")
    course.challengeAnswer(0).click()
    course.proceedToNextLesson()
    home.assertPath("/")
    .checkCourseComplete(2)
  })
})
