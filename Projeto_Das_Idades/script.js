function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fAno = document.getElementById('txtano')
    var res = document.getElementById('res')
    var img = window.document.getElementById('img')

    if (fAno.value.length == 0 || Number(fAno.value > ano)) {
        window.alert('[ERRO] Verifique os dados e tente novamente!')
    } else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fAno.value)

        var gênero = ' '
        if (fsex[0].checked) {
            img.setAttribute('src', '/Projetinhos/Imagens/tarde.jpg')
            gênero = 'Masculino'
        } else if(fsex[1].checked) {
            img.setAttribute('src', '/Projetinhos/Imagens/noite.jpg')
            gênero = 'Feminino'
        }
        
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${gênero} com ${idade} anos.`
        res.appendChild(img)
}
}