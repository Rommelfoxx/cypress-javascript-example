export const setupTestData = {
    createUserViaAPI: (user) => {
        return cy.createUser(user)
    },
    createProductViaAPI: (email, password, product) => {
        return cy.createProduct(email, password, product)
    }
}