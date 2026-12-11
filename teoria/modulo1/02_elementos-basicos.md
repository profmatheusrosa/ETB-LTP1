# Elementos básicos da linguagem
Agora que temos nosso ambiente pronto e rodamos nosso primeiro programa, vamos explorar os blocos de construção fundamentais da linguagem Java.

## Comentários
Comentários são textos ignorados pelo compilador, usados para explicar o código para outros desenvolvedores (ou para você mesmo no futuro).

```java
// Este é um comentário de linha única. Tudo após '//' nesta linha é ignorado.

/*
  Este é um comentário
  de múltiplas linhas.
  Tudo entre '/*' e '*/' é ignorado.
*/

/**
 * Este é um comentário Javadoc. Ele é usado para gerar documentação
 * automática para suas classes e métodos. Geralmente vem antes
 * de declarações de classes, métodos ou variáveis de instância.
 */
public class Comentarios {
    public static void main(String[] args) {
        // System.out.println("Esta linha não será executada.");
        System.out.println("Usar comentários torna o código mais legível!");
    }
}
```
**Boas Práticas:** Use comentários para explicar o porquê de algo ser feito de uma certa maneira, não apenas o que está sendo feito (o código em si já mostra o quê).

## Variáveis e tipos primitivos
**Variáveis** são contêineres que armazenam dados na memória. Em Java, toda variável deve ter um **tipo** definido, que determina que tipo de dado ela pode armazenar e quanta memória ocupa. Java é uma linguagem ***fortemente tipada***.

**Tipos Primitivos:** São os tipos de dados mais básicos, incorporados diretamente na linguagem.

*   **Tipos Inteiros:** Para números inteiros (sem parte decimal).
    *   `byte`: 8 bits. Faixa: -128 a 127. (Uso: economia de memória em arrays grandes).
    *   `short`: 16 bits. Faixa: -32,768 a 32,767.
    *   `int`: 32 bits. Faixa: -2.147.483.648 a 2.147.483.647. (**Tipo inteiro mais comum**).
    *   `long`: 64 bits. Faixa: Muito grande. Requer o sufixo `L` ou `l` no final do número. (Uso: quando `int` não é suficiente, ex: IDs de banco de dados, timestamps).

    ```java
    byte idadeUsuario = 30;
    short anoFabricacao = 2023;
    int populacaoCidade = 1250000;
    long populacaoMundial = 7800000000L; // Note o 'L'
    ```

*   **Tipos de Ponto Flutuante:** Para números com parte decimal.
    *   `float`: 32 bits. Precisão simples. Requer o sufixo `f` ou `F`. (Uso: menos comum, gráficos 3D, economia de memória).
    *   `double`: 64 bits. Precisão dupla. (**Tipo decimal mais comum**). O sufixo `d` ou `D` é opcional, pois é o padrão.

    ```java
    float precoProduto = 19.99f; // Note o 'f'
    double piAproximado = 3.1415926535;
    double salario = 2500.75;
    ```

*   **Tipo Caractere:** Para um único caractere Unicode.
    *   `char`: 16 bits. Usa aspas simples (`'`).

    ```java
    char inicialNome = 'J';
    char simbolo = '@';
    char digito = '5';
    char caractereUnicode = '\u0041'; // Representa 'A'
    ```

*   **Tipo Booleano:** Para valores verdadeiro/falso.
    *   `boolean`: Representa `true` ou `false`. (Uso: condições lógicas, flags).

    ```java
    boolean usuarioAtivo = true;
    boolean tarefaConcluida = false;
    boolean maiorDeIdade = (idadeUsuario >= 18); // Resultado será true ou false
    ```

**Declaração e Inicialização:**

```java
// Declaração (reserva espaço na memória)
int contador;
double taxa;
boolean estaChovendo;

// Inicialização (atribui um valor inicial)
contador = 0;
taxa = 0.05;
estaChovendo = false;

// Declaração e Inicialização juntas (mais comum)
String nomeAluno = "Maria"; // String não é primitivo, mas muito usado
int numeroVidas = 3;
```

## A classe `String`
Embora não seja um tipo primitivo, a classe `String` é fundamental em Java para representar sequências de caracteres (texto). Strings são **objetos**.

*   **Declaração:** Usa aspas duplas (`"`).

    ```java
    String saudacao = "Olá";
    String linguagem = "Java";
    String mensagem = saudacao + ", " + linguagem + "!"; // Concatenação com '+'
    System.out.println(mensagem); // Saída: Olá, Java!
    ```

*   **Imutabilidade:** Uma característica importante das Strings em Java é que elas são **imutáveis**. Isso significa que, uma vez criado um objeto String, seu conteúdo não pode ser alterado. Qualquer operação que *parece* modificar uma String (como concatenação ou `toUpperCase()`) na verdade cria um *novo* objeto String com o resultado.

    ```java
    String nome = "ana";
    String nomeMaiusculo = nome.toUpperCase(); // Cria uma NOVA String "ANA"

    System.out.println(nome);           // Saída: ana (original não mudou)
    System.out.println(nomeMaiusculo);  // Saída: ANA (nova string)
    ```

*   **Métodos Úteis (Exemplos):**
    *   `length()`: Retorna o número de caracteres.
    *   `toUpperCase()`: Retorna uma nova String em maiúsculas.
    *   `toLowerCase()`: Retorna uma nova String em minúsculas.
    *   `charAt(int index)`: Retorna o caractere na posição especificada (índice começa em 0).
    *   `substring(int beginIndex)`: Retorna uma nova String a partir do índice especificado.
    *   `substring(int beginIndex, int endIndex)`: Retorna uma nova String entre os índices (fim exclusivo).
    *   `equals(String anotherString)`: Compara o conteúdo de duas Strings (sensível a maiúsculas/minúsculas). **Use este para comparar Strings, NÃO `==`!**
    *   `equalsIgnoreCase(String anotherString)`: Compara o conteúdo ignorando maiúsculas/minúsculas.
    *   `contains(CharSequence s)`: Verifica se a String contém a sequência de caracteres especificada.
    *   `replace(char oldChar, char newChar)`: Retorna uma nova String substituindo ocorrências de um caractere.
    *   `trim()`: Retorna uma nova String removendo espaços em branco no início e no fim.

    ```java
    String frase = "  Aprender Java é divertido!  ";
    System.out.println("Tamanho: " + frase.length()); // Saída: 30
    System.out.println("Maiúsculas: " + frase.toUpperCase());
    System.out.println("Caractere no índice 3: " + frase.charAt(3)); // Saída: p
    System.out.println("Substring (do 11): " + frase.substring(11)); // Saída: Java é divertido! (com dois espaços finais)
    System.out.println("Substring (11 a 15): " + frase.substring(11, 15)); // Saída: Java
    System.out.println("Contém 'Java'? " + frase.contains("Java")); // Saída: true
    System.out.println("Substituir ' ' por '-': " + frase.replace(' ', '-'));
    System.out.println("Sem espaços extras: '" + frase.trim() + "'"); // Saída: 'Aprender Java é divertido!'

    String s1 = "Teste";
    String s2 = "teste";
    System.out.println("s1.equals(s2): " + s1.equals(s2)); // Saída: false
    System.out.println("s1.equalsIgnoreCase(s2): " + s1.equalsIgnoreCase(s2)); // Saída: true
    ```

## Operadores
Operadores são símbolos especiais que realizam operações em operandos (valores ou variáveis).

*   **Operadores Aritméticos:** Realizam cálculos matemáticos.
    *   `+` (Adição / Concatenação de String)
    *   `-` (Subtração)
    *   `*` (Multiplicação)
    *   `/` (Divisão)
        *   **Atenção:** Divisão entre inteiros resulta em um inteiro (truncado). Ex: `5 / 2` resulta em `2`. Para obter resultado decimal, pelo menos um operando deve ser `double` ou `float`. Ex: `5.0 / 2` resulta em `2.5`.
    *   `%` (Módulo - Resto da divisão) Ex: `5 % 2` resulta em `1`.

    ```java
    int a = 10;
    int b = 3;
    System.out.println("Soma: " + (a + b));       // Saída: 13
    System.out.println("Subtração: " + (a - b));  // Saída: 7
    System.out.println("Multiplicação: " + (a * b)); // Saída: 30
    System.out.println("Divisão Inteira: " + (a / b)); // Saída: 3
    System.out.println("Divisão Real: " + ( (double)a / b )); // Saída: 3.333... (cast)
    System.out.println("Módulo: " + (a % b));     // Saída: 1
    ```

*   **Operadores Relacionais:** Comparam dois valores e retornam `boolean` (`true` ou `false`).
    *   `==` (Igual a) - **Cuidado:** Para objetos como `String`, compara referências, não conteúdo. Use `.equals()`.
    *   `!=` (Diferente de)
    *   `>` (Maior que)
    *   `<` (Menor que)
    *   `>=` (Maior ou igual a)
    *   `<=` (Menor ou igual a)

    ```java
    int x = 5;
    int y = 8;
    System.out.println("x == y: " + (x == y)); // Saída: false
    System.out.println("x != y: " + (x != y)); // Saída: true
    System.out.println("x < y: " + (x < y));   // Saída: true
    ```

*   **Operadores Lógicos:** Combinam expressões booleanas.
    *   `&&` (E lógico - AND): Retorna `true` se **ambas** as expressões forem `true`. (Short-circuit: se a primeira for `false`, a segunda não é avaliada).
    *   `||` (OU lógico - OR): Retorna `true` se **pelo menos uma** das expressões for `true`. (Short-circuit: se a primeira for `true`, a segunda não é avaliada).
    *   `!` (NÃO lógico - NOT): Inverte o valor booleano (`true` vira `false`, `false` vira `true`).

    ```java
    boolean temSol = true;
    boolean fimDeSemana = false;
    System.out.println("Ir à praia? " + (temSol && fimDeSemana)); // Saída: false
    System.out.println("Ficar em casa? " + (temSol || fimDeSemana)); // Saída: true
    System.out.println("Não é fim de semana? " + !fimDeSemana); // Saída: true
    ```

*   **Operadores de Atribuição:** Atribuem valores a variáveis.
    *   `=` (Atribuição simples)
    *   `+=`, `-=`, `*=`, `/=`, `%=` (Atribuição composta - ex: `x += 5` é o mesmo que `x = x + 5`)

    ```java
    int saldo = 100;
    saldo += 50; // saldo agora é 150 (saldo = saldo + 50)
    saldo -= 20; // saldo agora é 130 (saldo = saldo - 20)
    System.out.println("Saldo final: " + saldo); // Saída: 130
    ```

*   **Operadores de Incremento e Decremento:** Aumentam ou diminuem o valor de uma variável numérica em 1.
    *   `++` (Incremento): `x++` (pós-incremento: usa o valor atual e depois incrementa) ou `++x` (pré-incremento: incrementa primeiro e depois usa o novo valor).
    *   `--` (Decremento): `x--` (pós-decremento) ou `--x` (pré-decremento).

    ```java
    int contador = 5;
    System.out.println("Pós-incremento: " + contador++); // Saída: 5 (usa 5, depois contador vira 6)
    System.out.println("Valor atual: " + contador);    // Saída: 6
    System.out.println("Pré-incremento: " + ++contador); // Saída: 7 (incrementa para 7, depois usa 7)

    int vidas = 3;
    System.out.println("Pós-decremento: " + vidas--); // Saída: 3 (usa 3, depois vidas vira 2)
    System.out.println("Valor atual: " + vidas);    // Saída: 2
    System.out.println("Pré-decremento: " + --vidas); // Saída: 1 (decrementa para 1, depois usa 1)
    ```

*   **Operador Ternário:** Uma forma concisa de escrever uma estrutura `if-else` simples.
    *   `condicao ? valor_se_verdadeiro : valor_se_falso`

    ```java
    int idade = 20;
    String status = (idade >= 18) ? "Maior de idade" : "Menor de idade";
    System.out.println(status); // Saída: Maior de idade

    double nota = 7.5;
    String resultado = (nota >= 7.0) ? "Aprovado" : "Reprovado";
    System.out.println(resultado); // Saída: Aprovado
    ```

*   **Precedência de Operadores:** Assim como na matemática, os operadores têm uma ordem de execução (ex: `*` e `/` antes de `+` e `-`). Use parênteses `()` para controlar a ordem quando necessário ou para tornar o código mais claro. Ex: `(a + b) * c`.

## Entrada e saída básica
Já vimos a saída com `System.out.println()`. Como lemos dados digitados pelo usuário? Usando a classe `Scanner`.

*   **Saída:**
    *   `System.out.println()`: Imprime o texto e move o cursor para a próxima linha.
    *   `System.out.print()`: Imprime o texto sem pular linha.

*   **Entrada (Usando `Scanner`):**
    1.  **Importar a classe:** Adicione `import java.util.Scanner;` no início do seu arquivo `.java` (antes da declaração da classe).
    2.  **Criar um objeto Scanner:** Dentro do método `main` (ou onde for usar), crie uma instância: `Scanner scanner = new Scanner(System.in);` (Isso diz ao Scanner para ler da entrada padrão, que é o teclado).
    3.  **Ler dados:** Use métodos do objeto `scanner`:
        *   `nextInt()`: Lê um valor inteiro.
        *   `nextDouble()`: Lê um valor double.
        *   `nextFloat()`: Lê um valor float.
        *   `nextBoolean()`: Lê um valor boolean (`true` ou `false`).
        *   `next()`: Lê a próxima "palavra" (sequência de caracteres até um espaço em branco).
        *   `nextLine()`: Lê a linha inteira de texto (até o Enter).
            *   **Cuidado:** Se você usou `nextInt()`, `nextDouble()`, etc., antes de `nextLine()`, a "quebra de linha" (Enter) que você pressionou fica no buffer. `nextLine()` lê essa quebra de linha vazia. Para resolver, consuma a quebra de linha pendente chamando `scanner.nextLine();` *antes* de ler a string desejada.
    4.  **Fechar o Scanner:** Quando não precisar mais ler dados, feche o scanner para liberar recursos: `scanner.close();`. É uma boa prática fazer isso no final do seu programa ou bloco `try-with-resources` (veremos isso mais tarde).

**Exemplo:**

```java
import java.util.Scanner; // 1. Importar

public class EntradaUsuario {
    public static void main(String[] args) {
        // 2. Criar o objeto Scanner
        Scanner leitor = new Scanner(System.in);

        System.out.print("Digite seu nome: ");
        String nome = leitor.nextLine(); // Lê a linha inteira

        System.out.print("Digite sua idade: ");
        int idade = leitor.nextInt(); // Lê um inteiro

        System.out.print("Digite sua altura (ex: 1.75): ");
        double altura = leitor.nextDouble(); // Lê um double

        // Consumir a quebra de linha pendente após nextDouble()
        leitor.nextLine();

        System.out.print("Qual sua linguagem favorita? ");
        String linguagem = leitor.nextLine(); // Lê a linha inteira corretamente agora

        System.out.println("\n--- Dados Digitados ---");
        System.out.println("Nome: " + nome);
        System.out.println("Idade: " + idade + " anos");
        System.out.println("Altura: " + altura + " m");
        System.out.println("Linguagem: " + linguagem);

        // 4. Fechar o Scanner
        leitor.close();
    }
}
```

## Prática: variáveis e tipos
1.  Crie um programa que declare variáveis para armazenar:
    *   O nome de um produto (`String`).
    *   O preço desse produto (`double`).
    *   A quantidade em estoque (`int`).
    *   Se o produto está disponível (`boolean`).
2.  Inicialize essas variáveis com valores fictícios.
3.  Imprima os valores no console de forma organizada, por exemplo:
    ```
    Produto: Notebook Gamer
    Preço: R$ 5499.90
    Quantidade: 15
    Disponível: true
    ```

## Prática: manipulação de Strings
1.  Crie um programa que peça ao usuário para digitar seu nome completo usando `Scanner`.
2.  Imprima:
    *   O nome completo em maiúsculas.
    *   O nome completo em minúsculas.
    *   O número total de caracteres no nome (incluindo espaços).
    *   A primeira letra do nome.
    *   As três últimas letras do nome. Se o nome tiver menos de três caracteres, exiba uma mensagem adequada em vez de chamar `substring` com um índice inválido.
    *   Substitua todos os espaços por underscores (`_`).

## Prática: operadores
1.  Crie um programa que peça ao usuário dois números inteiros.
2.  Calcule e imprima:
    *   A soma dos dois números.
    *   A diferença entre o primeiro e o segundo.
    *   O produto dos dois números.
    *   O resultado da divisão inteira do primeiro pelo segundo.
    *   O resto da divisão do primeiro pelo segundo.
    *   O resultado da divisão real (com casas decimais) do primeiro pelo segundo.
    *   Antes das divisões, verifique se o segundo número é diferente de zero; se for zero, informe que a divisão não pode ser realizada.
3.  Verifique e imprima se o primeiro número é maior que o segundo.
4.  Verifique e imprima se ambos os números são positivos (`> 0`).

## Prática: calculadora simples
1.  Crie um programa que funcione como uma calculadora básica:
    *   Peça ao usuário para digitar o primeiro número (`double`).
    *   Peça ao usuário para digitar o segundo número (`double`).
    *   Peça ao usuário para digitar a operação desejada (`+`, `-`, `*`, `/`). Pode usar `leitor.next()` para ler o operador como String.
    *   **Desafio:** Use o operador ternário ou estruturas `if` (que veremos a seguir) para realizar o cálculo correto com base no operador digitado e imprimir o resultado. Lide com a divisão por zero (imprima uma mensagem de erro se o segundo número for 0 e a operação for `/`).

    ---

---

[← Página anterior](./01_ambiente-introducao.md) · [Próxima página →](./03_estruturas-controle.md)
