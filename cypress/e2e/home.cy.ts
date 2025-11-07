import { HomePage } from "../pages"

const home = new HomePage()

describe("home page", () => {
  beforeEach(() => {
    home.go()
  })

  context("Hero Section1", () => {
    it("the h1 contains the correct text", () => {
      home
        .heroHeading()
        .contains("Testing Next.js Applications with Cypress")
    })

    it("the features on the homepage are correct", () => {
      home.featureStat(0).contains("4 Courses")
      home.featureStat(1).contains("25+ Lessons")
      home.featureStat(2).contains("Free and Open Source")
    })
  })

  context("Course section", () => {
    it("Course:Testing Your First Next.js Application", () => {
      home.courseStartLink(0).click()
      home.assertPath("/testing-your-first-application")
    })

    it("Course:Testing Foundation", () => {
      home.courseStartLink(1).click()
      home.assertPath("/testing-foundations")
    })

    it("Course:Cypress Fundamentals", () => {
      home.courseStartLink(2).click()
      home.assertPath("/cypress-fundamentals")
    })
  })
})
