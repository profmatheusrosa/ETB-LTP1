# Módulo 4: Manipulação de Strings

A classe `String` representa texto em Java. Ela é usada em entradas, mensagens, arquivos e identificadores. Este módulo aprofunda operações comuns e mostra quando usar `StringBuilder` ou `StringBuffer`.

## Fundamentos de Strings

### Imutabilidade e comparação

Objetos `String` são imutáveis. Métodos que parecem alterar o texto retornam uma nova string; o objeto original permanece igual.

```java
String nome = "ana";
String formatado = nome.toUpperCase();

System.out.println(nome);      // ana
System.out.println(formatado); // ANA
```

Use `equals` para comparar o conteúdo de duas strings. O operador `==` compara se as referências apontam para o mesmo objeto.

```java
String resposta = new String("sim");
System.out.println(resposta == "sim");       // false em geral
System.out.println(resposta.equals("sim")); // true
```

Use `equalsIgnoreCase` quando a diferença entre letras maiúsculas e minúsculas não for relevante. Normalize entradas do usuário de forma explícita antes de compará-las.

### Consultar e extrair texto

`length()` retorna a quantidade de unidades UTF-16 da string. `charAt(indice)` retorna o caractere em uma posição. Os índices começam em zero.

```java
String linguagem = "Java";
System.out.println(linguagem.length());   // 4
System.out.println(linguagem.charAt(0)); // J
System.out.println(linguagem.substring(1, 3)); // av
```

Em `substring(inicio, fim)`, o índice final não é incluído. Acessar uma posição inválida causa `StringIndexOutOfBoundsException`. Para texto com caracteres Unicode formados por mais de uma unidade UTF-16, `length()` não é sempre igual à quantidade percebida de caracteres.

### Buscar, verificar e transformar

Os métodos `contains`, `startsWith` e `endsWith` verificam se uma sequência aparece no texto. `indexOf` retorna a posição da primeira ocorrência ou `-1` se não encontrar.

```java
String email = "aluno@etb.edu.br";
boolean institucional = email.endsWith("@etb.edu.br");
int separador = email.indexOf('@');
```

`replace` substitui caracteres ou sequências literais. `toUpperCase` e `toLowerCase` convertem a capitalização. Em aplicações com regras linguísticas, considere informar uma localidade com `Locale`.

```java
String frase = "Java é simples";
String atualizada = frase.replace("simples", "versátil");
System.out.println(atualizada);
```

## Transformação e formatação de texto

### Remover espaços e dividir texto

`trim()` remove espaços das extremidades conforme a definição histórica do método. Em Java 11 ou mais recente, `strip()` considera espaços em branco Unicode. Nenhum dos dois remove espaços internos.

`split` divide o texto usando uma expressão regular e retorna um array. Caracteres especiais de expressões regulares, como ponto, precisam ser escapados.

```java
String dados = "Ana;17;Brasília";
String[] campos = dados.split(";");

String frase = "um   dois   três";
String[] palavras = frase.strip().split("\\s+");
```

Para validar formatos mais complexos, uma expressão regular pode ajudar. Para dados estruturados, prefira um formato próprio, como CSV com biblioteca adequada, em vez de separar manualmente quando houver aspas ou delimitadores escapados.

### Formatar valores

`String.format` cria uma string com valores inseridos em posições de formato. `printf` envia a saída formatada ao console.

```java
double media = 8.375;
String mensagem = String.format("Média: %.2f", media);
System.out.println(mensagem); // Média: 8,38 ou 8.38 conforme a localidade
```

A localidade do sistema pode afetar separadores decimais. Para uma saída previsível, forneça uma `Locale`, como `Locale.US` para ponto decimal, ou configure a localidade esperada para o programa.

## Construção de texto

### StringBuilder para montar texto

Como `String` é imutável, uma sequência de concatenações em um laço pode criar muitos objetos intermediários. `StringBuilder` oferece um buffer mutável e é a escolha comum para construir texto dentro de um único fluxo de execução.

```java
StringBuilder texto = new StringBuilder();
for (int i = 1; i <= 3; i++) {
    texto.append("Item ").append(i).append('\n');
}

String resultado = texto.toString();
System.out.print(resultado);
```

Métodos usados com frequência incluem `append`, `insert`, `delete`, `replace` e `reverse`. `toString()` produz uma `String` com o conteúdo final.

### StringBuffer e escolha da classe

`StringBuffer` oferece operações semelhantes às de `StringBuilder`, com sincronização nos métodos. Essa sincronização pode ser útil quando o mesmo buffer mutável é compartilhado entre threads, mas pode adicionar custo.

Prefira `StringBuilder` quando o buffer é usado localmente por uma única thread. Use `StringBuffer` apenas quando precisar compartilhar a mesma instância entre threads e a sincronização do objeto atender ao caso. Para concatenações simples e curtas, o operador `+` costuma ser claro e adequado.

## Prática integrada

### Roteiro de prática

Crie um programa que leia o nome completo de uma pessoa e exiba o nome normalizado, a quantidade de caracteres e as iniciais. Depois, leia uma frase e conte quantas palavras ela contém. Use `strip`, `split`, `charAt` e `StringBuilder` quando cada um fizer sentido.

A lista de [exercícios de entrada e saída](/exercicios/01_exercicios_entrada_saida_dados) inclui uma prática inicial de manipulação de texto.
