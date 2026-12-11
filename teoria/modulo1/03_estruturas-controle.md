# Decisões e estruturas de repetição
Programas interessantes geralmente não executam apenas uma sequência linear de comandos. Eles precisam tomar decisões baseadas em condições e repetir tarefas. Para isso, usamos as estruturas de controle.

## Estruturas de seleção
Permitem que o programa escolha qual bloco de código executar com base em uma condição booleana (`true` ou `false`).

*   **`if`:** Executa um bloco de código *se* a condição for verdadeira.

    ```java
    int temperatura = 25;

    if (temperatura > 30) {
        System.out.println("Está muito quente! Ligue o ar condicionado.");
        // Mais código pode ir aqui dentro do bloco if
    }
    System.out.println("Continuando o programa..."); // Esta linha sempre executa
    ```

*   **`if-else`:** Executa um bloco de código se a condição for verdadeira, e *outro* bloco se a condição for falsa.

    ```java
    int idade = 17;

    if (idade >= 18) {
        System.out.println("Você é maior de idade. Pode entrar.");
    } else {
        System.out.println("Você é menor de idade. Acesso negado.");
    }
    ```

*   **`if-else if-else`:** Permite testar múltiplas condições em sequência. O primeiro `if` ou `else if` cuja condição for verdadeira terá seu bloco executado. O bloco `else` final (opcional) é executado se *nenhuma* das condições anteriores for verdadeira.

    ```java
    double nota = 6.5;

    if (nota >= 9.0) {
        System.out.println("Conceito A - Excelente!");
    } else if (nota >= 7.0) {
        System.out.println("Conceito B - Bom");
    } else if (nota >= 5.0) {
        System.out.println("Conceito C - Suficiente");
    } else {
        System.out.println("Conceito D - Insuficiente");
    }
    ```

*   **`if`s Aninhados:** Você pode colocar estruturas `if` dentro de outras estruturas `if`.

    ```java
    boolean temIngresso = true;
    int idadeCliente = 20;

    if (temIngresso) {
        System.out.println("Ingresso verificado.");
        if (idadeCliente >= 18) {
            System.out.println("Idade verificada. Pode entrar na festa!");
        } else {
            System.out.println("Idade insuficiente para esta festa.");
        }
    } else {
        System.out.println("Sem ingresso, não pode entrar.");
    }
    ```

## Escolhas múltiplas com `switch`
É uma alternativa ao `if-else if-else` quando você precisa comparar uma variável com vários valores constantes específicos (inteiros, caracteres, Strings ou enums - veremos enums depois).

*   **Sintaxe:**

    ```java
    switch (variavel_para_testar) {
        case valor1:
            // Código a ser executado se variavel_para_testar == valor1
            break; // Importante! Sai do switch. Sem ele, executa o próximo case (fall-through).
        case valor2:
            // Código a ser executado se variavel_para_testar == valor2
            break;
        case valor3:
        case valor4: // Múltiplos cases podem executar o mesmo bloco
            // Código para valor3 ou valor4
            break;
        default:
            // Código a ser executado se nenhum case corresponder (opcional)
            // Não precisa de break aqui, pois é o último.
    }
    ```

*   **Exemplo (Dia da Semana):**

    ```java
    int diaSemana = 3; // 1=Domingo, 2=Segunda, ... 7=Sábado
    String nomeDia;

    switch (diaSemana) {
        case 1:
            nomeDia = "Domingo";
            break;
        case 2:
            nomeDia = "Segunda-feira";
            break;
        case 3:
            nomeDia = "Terça-feira";
            break;
        case 4:
            nomeDia = "Quarta-feira";
            break;
        case 5:
            nomeDia = "Quinta-feira";
            break;
        case 6:
            nomeDia = "Sexta-feira";
            break;
        case 7:
            nomeDia = "Sábado";
            break;
        default:
            nomeDia = "Dia inválido";
            // break opcional aqui
    }
    System.out.println("Hoje é: " + nomeDia); // Saída: Hoje é: Terça-feira
    ```

*   **Exemplo (String - Java 7+):**

    ```java
    String tipoUsuario = "admin";
    String permissao;

    switch (tipoUsuario.toLowerCase()) { // Boa prática: normalizar a string
        case "admin":
            permissao = "Acesso Total";
            break;
        case "editor":
            permissao = "Acesso para Edição";
            break;
        case "viewer":
            permissao = "Acesso para Visualização";
            break;
        default:
            permissao = "Acesso Negado";
    }
    System.out.println("Permissão: " + permissao); // Saída: Permissão: Acesso Total
    ```

**`switch` vs `if-else if`:** Use `switch` quando tiver uma variável sendo comparada com múltiplos valores *constantes*. Use `if-else if` para condições mais complexas (intervalos, múltiplas variáveis, etc.).

## Estruturas de repetição
Permitem executar um bloco de código várias vezes.

Os exemplos de `while` e `do-while` abaixo são trechos para colocar dentro de um método. Para compilá-los, adicione `import java.util.Scanner;` antes da declaração da classe.

*   **`for`:** Ideal quando você sabe *quantas vezes* quer repetir o bloco de código.
    *   **Sintaxe:** `for (inicializacao; condicao; atualizacao) { // código a repetir }`
        *   `inicializacao`: Executada uma única vez no início (ex: `int i = 0`).
        *   `condicao`: Verificada *antes* de cada iteração. Se `true`, o bloco executa. Se `false`, o loop termina.
        *   `atualizacao`: Executada *ao final* de cada iteração (ex: `i++`).

    ```java
    // Imprimir números de 0 a 4
    System.out.println("Contagem com for:");
    for (int i = 0; i < 5; i++) {
        System.out.println("i = " + i);
    }
    // Saída:
    // i = 0
    // i = 1
    // i = 2
    // i = 3
    // i = 4

    // Contagem regressiva
    System.out.println("\nContagem regressiva:");
    for (int j = 5; j > 0; j--) {
        System.out.println(j);
    }
    System.out.println("Fogo!");
    ```

*   **`while`:** Ideal quando você quer repetir *enquanto* uma condição for verdadeira, mas não sabe exatamente quantas vezes isso vai acontecer. A condição é verificada *antes* de cada iteração.

    ```java
    Scanner leitor = new Scanner(System.in);
    int numeroDigitado = 0;

    // Pede números até que o usuário digite -1
    while (numeroDigitado != -1) {
        System.out.print("Digite um número (ou -1 para sair): ");
        numeroDigitado = leitor.nextInt();

        if (numeroDigitado != -1) {
             System.out.println("Você digitou: " + numeroDigitado);
        }
    }
    System.out.println("Programa encerrado.");
    // Lembre de fechar o scanner se não for mais usá-lo
    // leitor.close(); // Fechar aqui pode dar erro se precisar ler depois
    ```
    **Cuidado:** Certifique-se de que a condição do `while` eventualmente se torne `false`, caso contrário, você terá um *loop infinito*.

*   **`do-while`:** Similar ao `while`, mas a condição é verificada *depois* da execução do bloco. Isso garante que o bloco de código seja executado *pelo menos uma vez*, mesmo que a condição seja inicialmente falsa.

    ```java
    Scanner input = new Scanner(System.in);
    int opcao;

    // Exibe um menu e repete até que o usuário escolha sair (opção 0)
    do {
        System.out.println("\n--- Menu ---");
        System.out.println("1. Opção A");
        System.out.println("2. Opção B");
        System.out.println("0. Sair");
        System.out.print("Escolha uma opção: ");
        opcao = input.nextInt();

        switch (opcao) {
            case 1:
                System.out.println("Você escolheu a Opção A.");
                break;
            case 2:
                System.out.println("Você escolheu a Opção B.");
                break;
            case 0:
                System.out.println("Saindo...");
                break;
            default:
                System.out.println("Opção inválida!");
        }
    } while (opcao != 0); // Condição verificada no final

    input.close(); // Fechar o scanner no final do uso
    ```

## Controle de fluxo com `break` e `continue`
*   **`break`:** Interrompe imediatamente a execução do loop (`for`, `while`, `do-while` ou `switch`) mais interno em que se encontra. O programa continua na primeira instrução *após* o loop.

    ```java
    System.out.println("\nExemplo com break:");
    for (int i = 0; i < 10; i++) {
        if (i == 5) {
            System.out.println("Encontrei o 5, saindo do loop!");
            break; // Interrompe o for
        }
        System.out.println("i = " + i);
    }
    System.out.println("Loop finalizado.");
    // Saída: i = 0, i = 1, i = 2, i = 3, i = 4, Encontrei o 5..., Loop finalizado.
    ```

*   **`continue`:** Pula o restante da iteração atual do loop e passa para a próxima iteração (verifica a condição e executa a atualização no `for`).

    ```java
    System.out.println("\nExemplo com continue:");
    for (int i = 0; i < 5; i++) {
        if (i == 2) {
            System.out.println("Pulando a iteração onde i = 2");
            continue; // Pula o System.out.println abaixo para i=2
        }
        System.out.println("Processando i = " + i);
    }
    // Saída: Processando i = 0, Processando i = 1, Pulando..., Processando i = 3, Processando i = 4
    ```

## Prática: verificar par ou ímpar
1.  Crie um programa que peça ao usuário um número inteiro.
2.  Use `if-else` e o operador módulo (`%`) para verificar se o número é par ou ímpar.
3.  Imprima o resultado (ex: "O número 10 é par." ou "O número 7 é ímpar.").

## Prática: calculadora com `switch`
1.  Revisite a Prática 2.4 (Calculadora Simples).
2.  Em vez de usar `if-else if`, use uma estrutura `switch` para lidar com as diferentes operações (`+`, `-`, `*`, `/`) digitadas pelo usuário (lembre-se que `switch` funciona com Strings a partir do Java 7).
3.  Inclua um `default` case para operações inválidas.
4.  Mantenha a verificação para evitar divisão por zero.

## Prática: tabuada com `for`
1.  Peça ao usuário um número inteiro.
2.  Use um loop `for` para calcular e imprimir a tabuada desse número, de 1 a 10.
    *   Exemplo de saída para o número 7:
        ```
        Tabuada do 7:
        7 x 1 = 7
        7 x 2 = 14
        ...
        7 x 10 = 70
        ```

## Prática: adivinhar o número com `while`
1.  Gere um número aleatório entre 1 e 100. (Dica: use `int numeroSecreto = (int)(Math.random() * 100) + 1;`. Você pode precisar importar `java.util.Random` e usar `Random random = new Random(); int numeroSecreto = random.nextInt(100) + 1;` também).
2.  Use um loop `while` para pedir ao usuário que adivinhe o número.
3.  Dentro do loop:
    *   Leia o palpite do usuário.
    *   Compare o palpite com o número secreto.
    *   Dê dicas ao usuário: "Muito alto!", "Muito baixo!" ou "Parabéns, você acertou!".
    *   O loop deve continuar *enquanto* o palpite for diferente do número secreto.
4.  Conte quantas tentativas o usuário levou para acertar e mostre no final.

## Prática: menu com `do-while`
1.  Crie um programa que simule um caixa eletrônico simples usando `do-while`.
2.  Mantenha uma variável para o saldo (`double`, comece com um valor, ex: 1000.0).
3.  Exiba um menu com opções:
    *   1. Ver Saldo
    *   2. Depositar
    *   3. Sacar
    *   0. Sair
4.  Use `switch` dentro do `do-while` para tratar a opção escolhida:
    *   Ver Saldo: Mostre o saldo atual.
    *   Depositar: Peça o valor a depositar (`double`), some ao saldo.
    *   Sacar: Peça o valor a sacar (`double`), verifique se há saldo suficiente (`if`), se sim, subtraia do saldo, senão, mostre "Saldo insuficiente".
    *   Sair: Termine o loop.
    *   Default: Mostre "Opção inválida".
5.  O loop continua enquanto a opção não for 0. Certifique-se de fechar o `Scanner` após o loop.

---

[← Página anterior](./02_elementos-basicos.md) · [Próxima página →](./04_resumo.md)
