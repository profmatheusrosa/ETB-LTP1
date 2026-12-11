# Prática integrada

## Roteiro de prática

Crie um programa que leia o nome completo de uma pessoa e uma frase. O programa deve exibir o nome normalizado, a quantidade de caracteres, as iniciais e a quantidade de palavras da frase.

Para esta atividade, normalize o nome removendo espaços das extremidades e substituindo sequências de espaços internos por um único espaço. Preserve as letras maiúsculas e minúsculas digitadas. Se o nome ficar vazio, informe que é necessário digitar pelo menos uma palavra.

Conte caracteres usando `String.length()`. Nesta atividade, o resultado é a quantidade de unidades UTF-16 da string normalizada. Não interprete esse valor como quantidade universal de caracteres percebidos.

Monte as iniciais com `StringBuilder`. Para contar palavras, trate primeiro a frase vazia ou composta apenas por espaços. Nesse caso, o total é zero; nos demais casos, remova os espaços das extremidades e divida por uma ou mais ocorrências de espaço em branco:

```java
String fraseNormalizada = frase.strip();
int quantidadePalavras = fraseNormalizada.isEmpty()
    ? 0
    : fraseNormalizada.split("\\s+").length;
```

Use `String.format` ou `printf` para apresentar um resumo alinhado, com o nome, o total de caracteres, as iniciais e a quantidade de palavras.

Teste o programa com um nome de uma palavra, um nome com várias palavras e espaços repetidos, uma entrada de nome vazia ou só com espaços, uma frase comum e uma frase vazia ou só com espaços. Compare a saída com o resultado esperado para cada caso.

A lista de [exercícios de entrada e saída](/exercicios/01_exercicios_entrada_saida_dados) inclui uma prática inicial de manipulação de texto.
