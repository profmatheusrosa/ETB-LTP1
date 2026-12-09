# Construção de texto

## StringBuilder para montar texto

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

## StringBuffer e escolha da classe

`StringBuffer` oferece operações semelhantes às de `StringBuilder`, com sincronização nos métodos. Essa sincronização pode ser útil quando o mesmo buffer mutável é compartilhado entre threads, mas pode adicionar custo.

Prefira `StringBuilder` quando o buffer é usado localmente por uma única thread. Use `StringBuffer` apenas quando precisar compartilhar a mesma instância entre threads e a sincronização do objeto atender ao caso. Para concatenações simples e curtas, o operador `+` costuma ser claro e adequado.
