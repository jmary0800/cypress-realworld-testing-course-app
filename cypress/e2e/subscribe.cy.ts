import { SubscribePage } from "../pages"

const subscribe = new SubscribePage()

describe("Newsletter Subscribe Form", () => {
  beforeEach(() => {
    subscribe.go()
  })

  it("allows users to subscribe to the email list", () => {
    subscribe.fillEmail("tom@aol.com").submit()
    subscribe.successMessage().should("exist").contains("tom@aol.com")
  })

  it("does not allow an invalid email address", () => {
    subscribe.fillEmail("tom").submit()
    subscribe.successMessage().should("not.exist")
  })

  it("does not allow an already subscribed email address", () => {
    subscribe.fillEmail("john@example.com").submit()
    subscribe.successMessage().should("not.exist")
    subscribe.serverError().should("exist").contains("already exists")
  })
})
