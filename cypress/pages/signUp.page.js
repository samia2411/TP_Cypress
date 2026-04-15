///<reference types= "cypress"/>

class signUP {

    //les locators
    elements= {
        icon:()=>cy.get('.icon-account.bg__red'),
        Email:()=>cy.get('#newEmail'),
        INSCRIPTION:()=> cy.get('#signup >.btn-container >.btn').first(),
        MsgErreur:()=> cy.get('.message.message__error.errors.signup_error'),
        Prenom:()=>cy.get('#customer_firstName'),
        Nom:()=>cy.get('#customer_lastName'),
        confMail:()=> cy.get('#customer_emailConfirm'),
        password:()=>cy.get('#customer_password'),
        dateNaiss:()=>cy.get('#customer_birthday'),
        CheckBox:()=>cy.get('#legalmentions'),
        inscriptionFinal:()=>cy.get('#submitBtn'),
    }

    //les methodes
    clickIcon(){
        this.elements.icon().click()
    }
     SaisirMail(e) {
      this.elements.Email().type(e)
     }
     Sinscrire(){
        this.elements.INSCRIPTION().click()
     }
     messageErreur(){
        return this.elements.MsgErreur()
     }
      SaisirPrenom(p) {
      this.elements.Prenom().type(p)
     }
      SaisirNom(n) {
      this.elements.Nom().type(n)
     }
      confirmerMail(c) {
      this.elements.confMail().type(c)
     }
      SaisirPassword(p) {
      this.elements.password().type(p)
     }
      SaisirDateNaiss(d) {
         this.elements.dateNaiss().clear().type(d)
      }
    
     cocherBox(){
      return this.elements.CheckBox().check({force: true })
      }
    
     clickinscriptionFnial() {
       return this.elements.inscriptionFinal()
     } ;
     


}
export default new signUP()