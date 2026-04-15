///<reference types= "cypress"/>

import loginPage from "../pages/Login.page.js";
import signUpPage from "../pages/signUp.page.js";

describe('sínscrire au site Glowria ', () => {
    beforeEach(() => {
        cy.visit('https://glowria.com/');

    })
    afterEach(function () {
        cy.clearCookies();
        cy.clearAllLocalStorage();
        sessionStorage.clear();
    });

    it('login valide', {tag:"@regression"},() => {
        signUpPage.clickIcon()
        loginPage.saisirEmail("samia@gmail.com")
        loginPage.saisirPassword("Samia123@")
        loginPage.clickLogin(),
        cy.url().should("include", 'https://glowria.com/');
        //clicker sur profil pour verifier si je suis sur mon profil
        cy.get('#myaccount').click()
        //redirection vers le dashboard du profil
        cy.url().should("include", '/account/dashboard');      
        
    });

    it('login invalide',{tag:"@ivalide"}, () => {
        signUpPage.clickIcon()
        loginPage.saisirEmail("samia@gmail.com")
        loginPage.saisirPassword("Samia123")
        loginPage.clickLogin(),
        loginPage.mesageErreur().should('be.visible') //.and('contain', 'Email ou mot Les identifiants ne sont pas corrects')
    });

});

