/// <reference types="cypress" />

describe("Portfolio navigation", () => {
  it("opens the home page and navigates to About Me", () => {
    cy.visit("http://localhost:5173");

    cy.contains("About Me").click();

    cy.url().should("include", "/about");

    cy.contains("About Me").should("be.visible");
  });
});