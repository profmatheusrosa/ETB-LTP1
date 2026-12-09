# Transformação e formatação de texto

## Remover espaços e dividir texto

`trim()` remove espaços das extremidades conforme a definição histórica do método. Em Java 11 ou mais recente, `strip()` considera espaços em branco Unicode. Nenhum dos dois remove espaços internos.

`split` divide o texto usando uma expressão regular e retorna um array. Caracteres especiais de expressões regulares, como ponto, precisam ser escapados.

```java
String dados = "Ana;17;Brasília";
String[] campos = dados.split(";");

String frase = "um   dois   três";
String[] palavras = frase.strip().split("\\s+");
```

Para validar formatos mais complexos, uma expressão regular pode ajudar. Para dados estruturados, prefira um formato próprio, como CSV com biblioteca adequada, em vez de separar manualmente quando houver aspas ou delimitadores escapados.

## Formatar valores

`String.format` cria uma string com valores inseridos em posições de formato. `printf` envia a saída formatada ao console.

```java
double media = 8.375;
String mensagem = String.format("Média: %.2f", media);
System.out.println(mensagem); // Média: 8,38 ou 8.38 conforme a localidade
```

A localidade do sistema pode afetar separadores decimais. Para uma saída previsível, forneça uma `Locale`, como `Locale.US` para ponto decimal, ou configure a localidade esperada para o programa.
