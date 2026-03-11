import {calcularMedia, definirStatus} from './opc.js'

// Query selector tem como retorno a TAG
let nota1 = document.querySelector('.nota1_aluno1')
let nota2 = document.querySelector('.nota2_aluno1')
let nota3 = document.querySelector('.nota3_aluno1')
let mediaTela = document.querySelector('.media_aluno1')


// Retirar apenas o texto da tag
nota1 = parseInt(nota1.textContent)
nota2 = parseInt(nota2.textContent)
nota3 = parseInt(nota3.textContent)

let media = calcularMedia(nota1, nota2, nota3)
mediaTela.textContent = media.toFixed(2)
definirStatus(media)


