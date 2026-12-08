# 🚀 Desafio Final do Módulo 1 🚀

**Título:** Calculadora de IMC (Índice de Massa Corporal) Interativa

**Objetivo:** Criar um programa que calcula o IMC de um usuário, classifica o resultado e pergunta se ele deseja calcular novamente.

**Requisitos:**

1.  **Boas-vindas:** Cumprimente o usuário.
2.  **Loop Principal:** Use um loop (`do-while` é uma boa opção) para permitir que o usuário faça múltiplos cálculos sem reiniciar o programa. O loop deve continuar enquanto o usuário desejar.
3.  **Entrada de Dados:** Dentro do loop, peça ao usuário:
    *   Seu peso em quilogramas (`double`).
    *   Sua altura em metros (`double`). Use `Scanner` para ler os valores. Lembre-se de tratar a questão do `nextLine()` se necessário.
4.  **Cálculo do IMC:** Calcule o IMC usando a fórmula: `imc = peso / (altura * altura)`.
5.  **Classificação:** Use `if-else if-else` para classificar o IMC de acordo com as faixas comuns (pesquise as faixas padrão da OMS):
    *   Abaixo de 18.5: Abaixo do peso
    *   18.5 a 24.9: Peso normal
    *   25.0 a 29.9: Sobrepeso
    *   30.0 a 34.9: Obesidade Grau I
    *   35.0 a 39.9: Obesidade Grau II
    *   Acima de 40.0: Obesidade Grau III (Mórbida)
6.  **Exibição do Resultado:** Mostre ao usuário o valor do IMC calculado (com 2 casas decimais - Dica: use `System.out.printf("Seu IMC é: %.2f\n", imc);`) e a classificação correspondente.
7.  **Continuar?** Pergunte ao usuário se ele deseja calcular outro IMC (ex: "Deseja calcular novamente? (s/n)"). Leia a resposta (`char` ou `String`). Converta para minúsculas para facilitar a comparação (`.toLowerCase()`).
8.  **Condição de Saída:** O loop principal deve terminar se a resposta do usuário *não* for 's'.
9.  **Despedida:** Quando o loop terminar, exiba uma mensagem de despedida.
10. **Boas Práticas:** Use comentários, nomes de variáveis significativos e feche o `Scanner` corretamente no final do programa (fora do loop).

Este desafio integra `Scanner`, tipos `double`, operadores aritméticos, `if-else if-else`, formatação de saída e um loop `do-while` com condição de saída baseada na entrada do usuário. Boa sorte!

---

[← Página anterior](./04_resumo.md) · [Próxima página →](../modulo2/modulo2.md)
