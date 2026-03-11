export function calcularMedia(nota1, nota2, nota3){
    let media = (nota1 + nota2 + nota3) / 3
    return media
}

export function definirStatus(media){
    let statusAluno1 = document.querySelector('.status_aluno1')
    if(media < 4){
    // reprovado
    statusAluno1.textContent = "REPROVADO"
} else if(media < 6){
    // recuperação
    statusAluno1.textContent = "RECUPERAÇÃO"
} else{
    // aprovado
    statusAluno1.textContent = "APROVADO"
}
}

