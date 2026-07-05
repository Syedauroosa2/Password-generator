function createPassword(){
    let passLengths = document.getElementById('length').value || 8;
    let cahrs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@!#$%&*()<>-_+";
    let password = "";

    for(let i =0; i <= passLengths; i++ ){
    password +=cahrs.charAt (Math.floor (Math.random() * cahrs.length) );
    document.getElementById('password').value = password;

    }
    
}