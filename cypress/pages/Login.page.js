///<reference types= "cypress"/>
class loginPage {
    //les locators
    elements = {
         icon:()=>cy.get('.icon-account.bg__red'),
         Email: ()=>cy.get('#email'),
         password:()=>cy.get('#password'),
         btnlogin:()=>cy.get('.block__content__left >.custom-form >.btn-container >.btn').first(),
         erreurMsg:()=>cy.get('.errors'),
    }

    //les methodes
    clickIcon(){
       this.elements.icon().click()
    }
    saisirEmail(m){
        this.elements.Email().type(m)
    }
    saisirPassword(p){
        this.elements.password().type(p)
    }
    clickLogin(){
        this.elements.btnlogin().should('be.visible').click()
    }
    
    mesageErreur(){
        return this.elements.erreurMsg()
    }
}
export default new loginPage()