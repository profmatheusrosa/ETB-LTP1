# Fundamentos de Strings

## Imutabilidade e comparação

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
System.out.println(resposta == "sim");       // false: são referências diferentes
System.out.println(resposta.equals("sim")); // true
```

Use `equalsIgnoreCase` quando a diferença entre letras maiúsculas e minúsculas não for relevante. Normalize entradas do usuário de forma explícita antes de compará-las.

## Consultar e extrair texto

`length()` retorna a quantidade de unidades UTF-16 da string. `charAt(indice)` retorna o caractere em uma posição. Os índices começam em zero.

```java
String linguagem = "Java";
System.out.println(linguagem.length());   // 4
System.out.println(linguagem.charAt(0)); // J
System.out.println(linguagem.substring(1, 3)); // av
```

Em `substring(inicio, fim)`, o índice final não é incluído. Acessar uma posição inválida causa `StringIndexOutOfBoundsException`. Para texto com caracteres Unicode formados por mais de uma unidade UTF-16, `length()` não é sempre igual à quantidade percebida de caracteres.

## Buscar, verificar e transformar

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
