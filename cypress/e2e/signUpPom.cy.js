///<reference types= "cypress"/>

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


    //inscription valide 
    it('inscrption valide', {tag:"@regression"},() => {
        signUpPage.clickIcon()
        let random = Math.floor(Math.random() * 204);
        let mail = "samiaaa" + random + "@gmail.com"
        let password = "Sami@" + random + "A1";

        signUpPage.SaisirMail(mail)
        signUpPage.Sinscrire()
        cy.url().should("include", '/signup');
         //remplir le formulaire dscription
        signUpPage.SaisirPrenom('samia');
        signUpPage.SaisirNom('bouzef');
        signUpPage.confirmerMail(mail);
        signUpPage.SaisirPassword(password);
        signUpPage.SaisirDateNaiss("19011999");
        signUpPage.cocherBox().should('be.checked');
        signUpPage.clickinscriptionFnial().should('not.be.disabled').click();
        ///apres la connexion il me rederige vers  la page https://glowria.com/ mais je dois vérifier le profil 
        cy.url().should("include", 'https://glowria.com/');
        //clicker sur profil pour verifier que l'inscription est reussie
        cy.get('#myaccount').click()
        //redirection vers le dashboard du profil
        cy.url().should("include", '/account/dashboard');

    });

    //inscription ivalide(email deja utilisé)
    it('inscription invalide',{tag:"@invalide"}, () => {
        signUpPage.clickIcon()
        signUpPage.SaisirMail("samia@gmail.com")
        signUpPage.Sinscrire()
        signUpPage.messageErreur().should('be.visible') 
        
    });

});