# Desafio Final do Módulo 1
**Título:** Calculadora de IMC (Índice de Massa Corporal) Interativa

**Objetivo:** Criar um programa que calcula o IMC de um usuário, classifica o resultado e pergunta se ele deseja calcular novamente.

**Requisitos:**

1.  **Boas-vindas:** Cumprimente o usuário.
2.  **Loop Principal:** Use um loop (`do-while` é uma boa opção) para permitir que o usuário faça múltiplos cálculos sem reiniciar o programa. O loop deve continuar enquanto o usuário desejar.
3.  **Entrada de Dados:** Dentro do loop, peça ao usuário:
    *   Seu peso em quilogramas (`double`).
    *   Sua altura em metros (`double`). Use `Scanner` para ler os valores. Lembre-se de tratar a questão do `nextLine()` se necessário.
    *   Verifique se peso e altura são maiores que zero antes de calcular; se algum valor for inválido, informe o problema e solicite novos valores.
4.  **Cálculo do IMC:** Calcule o IMC usando a fórmula: `imc = peso / (altura * altura)`.
5.  **Classificação:** Use `if-else if-else` com limites consecutivos, sem lacunas:
    *   `imc < 18.5`: Abaixo do peso.
    *   `imc >= 18.5 && imc < 25.0`: Peso normal.
    *   `imc >= 25.0 && imc < 30.0`: Sobrepeso.
    *   `imc >= 30.0 && imc < 35.0`: Obesidade Grau I.
    *   `imc >= 35.0 && imc < 40.0`: Obesidade Grau II.
    *   `imc >= 40.0`: Obesidade Grau III.
6.  **Exibição do Resultado:** Mostre ao usuário o valor do IMC calculado (com 2 casas decimais - Dica: use `System.out.printf("Seu IMC é: %.2f\n", imc);`) e a classificação correspondente.
7.  **Continuar?** Pergunte se deseja calcular outro IMC (`s/n`). Leia a resposta como `String`, remova os espaços das extremidades e compare o conteúdo com `equalsIgnoreCase`.
8.  **Validar a resposta:** Aceite apenas `s` ou `n`; repita a pergunta para qualquer outra resposta.
9.  **Condição de Saída:** Continue o loop principal enquanto a resposta válida for `s`.
10. **Despedida:** Quando o loop terminar, exiba uma mensagem de despedida.
11. **Boas Práticas:** Use comentários, nomes de variáveis significativos e feche o `Scanner` corretamente no final do programa (fora do loop).

Este desafio integra `Scanner`, tipos `double`, operadores aritméticos, `if-else if-else`, formatação de saída e um loop `do-while` com condição de saída baseada na entrada do usuário. Boa sorte!

---

[← Página anterior](./04_resumo.md) · [Próxima página →](../modulo2/modulo2.md)
