import { HomePage, CoursePage } from "../pages"

const home = new HomePage()
const course = new CoursePage()

describe("User Journey", () => {
  beforeEach(() => {
    home.go()
  })

  it("a user can find a course and complete the course lessons", () => {
    course.goToCourseFromHome(1)
      .assertOnCourseRoot('testing-foundations')

    course.nextLessonButton().click()
    course.assertOnCourseLesson("testing-foundations","testing-is-a-mindset")

    course.challengeAnswer(0).click()
    course.proceedToNextLesson()
    course.assertOnCourseLesson("testing-foundations","knowing-what-to-test")

    course.challengeAnswer(1).click()
    course.nextLessonButton().should("not.be.visible")
    course.challengeAnswer(0).click()
    course.proceedToNextLesson()
    course.assertOnCourseLesson("testing-foundations","manual-vs-automated-testing")

    course.challengeAnswer(1).click()
    course.nextLessonButton().should("not.be.visible")
    course.challengeAnswer(0).click()
    course.proceedToNextLesson()
    home.assertPath("/")
    .checkCourseComplete(1)
  })
})
