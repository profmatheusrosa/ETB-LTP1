# Validação de dados e aplicação em projetos

## Validar sem usar exceções como controle normal

Valide dados externos antes de executar operações que dependem deles. Use condições comuns para resultados esperados, como uma opção de menu inválida. Reserve exceções para condições excepcionais ou para indicar que um contrato foi violado.

```java
if (opcao < 0 || opcao > 3) {
    System.out.println("Opção inexistente. Escolha de 0 a 3.");
} else {
    executarOpcao(opcao);
}
```

Não use um `try/catch` vazio. Ele elimina a informação sobre o erro e torna o comportamento difícil de entender. Se não puder resolver a exceção naquele nível, permita que ela seja propagada ou converta-a preservando a causa.

## Exercício: condição ou exceção?

Classifique cada situação e implemente o tratamento adequado:

* O usuário escolhe uma opção de menu que não existe. Mostre uma mensagem e permita uma nova escolha.
* Um método `sacar` recebe um valor negativo, que viola o contrato da operação. Lance uma exceção apropriada e trate-a no ponto que consegue explicar o problema.

Para cada caso, explique por que uma condição ou uma exceção representa melhor a situação. Teste também uma entrada válida para confirmar que o fluxo normal continua funcionando.

## Aplicação nos projetos

Nos projetos de orientação a objetos, valide argumentos em construtores e métodos. Em projetos que exigem exceções personalizadas, crie uma classe de exceção para cada regra específica do domínio e capture-a no ponto em que o programa puder informar o problema ou pedir nova entrada.

Os [projetos práticos da A3](/projetos/projetoA3/projetoA3a) aplicam POO, coleções e exceções personalizadas. Use o [módulo de orientação a objetos](/teoria/modulo2/modulo2) e o [módulo de arrays e coleções](/teoria/modulo3/modulo3) como pré-requisitos.
