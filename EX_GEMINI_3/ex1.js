function validarSenha(senha){
        if(senha.length >= 8 ) {
            console.log(`${senha} é uma senha válida!`);
            return true;
        } else {
            console.log(`${senha} é uma senha pequena. Mínimo 8 caracteres`);
            return false;
        }
        
    }
   

let minhaSenha = validarSenha("md");
console.log(minhaSenha);