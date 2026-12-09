# Módulo 3: Arrays e Coleções de Objetos

Arrays e coleções guardam grupos de valores. Arrays têm tamanho fixo. As coleções da biblioteca Java oferecem operações e comportamentos próprios para conjuntos de dados que podem crescer ou precisam de regras de organização específicas.

## Arrays

### Arrays: sequência de tamanho fixo

Um array armazena elementos do mesmo tipo e tem tamanho definido quando é criado. Os índices começam em zero e vão até `length - 1`.

```java
int[] notas = new int[4];
notas[0] = 8;
notas[1] = 7;
notas[2] = 10;
notas[3] = 9;

System.out.println(notas.length); // 4
System.out.println(notas[2]);    // 10
```

Também é possível declarar e inicializar os valores de uma vez:

```java
String[] dias = {"segunda", "terça", "quarta"};
```

Acessar um índice fora dos limites causa `ArrayIndexOutOfBoundsException`. Verifique o índice antes de ler ou escrever.

### Percorrer e processar arrays

O `for` tradicional dá acesso ao índice e é útil quando o algoritmo precisa da posição. O `for-each` percorre os elementos quando o índice não é necessário.

```java
int[] valores = {4, 8, 2, 10};
int soma = 0;

for (int i = 0; i < valores.length; i++) {
    soma += valores[i];
}

double media = (double) soma / valores.length;
System.out.println("Média: " + media);

for (int valor : valores) {
    System.out.println(valor);
}
```

O tipo de retorno de um array de objetos pode conter referências nulas até que cada posição seja inicializada. Os arrays de tipos primitivos começam com valores padrão, como `0` e `false`.

### Arrays multidimensionais

Um array bidimensional pode representar uma tabela de linhas e colunas. Em Java, ele é um array cujos elementos também são arrays.

```java
int[][] matriz = {
    {1, 2, 3},
    {4, 5, 6}
};

for (int linha = 0; linha < matriz.length; linha++) {
    for (int coluna = 0; coluna < matriz[linha].length; coluna++) {
        System.out.print(matriz[linha][coluna] + " ");
    }
    System.out.println();
}
```

As linhas podem ter tamanhos diferentes. Por isso, use `matriz[linha].length` para obter o número de colunas daquela linha.

### Copiar, comparar e ordenar arrays

Atribuir um array a outra variável copia a referência, não os elementos. As duas variáveis passam a apontar para o mesmo array.

```java
int[] original = {1, 2, 3};
int[] referencia = original;
referencia[0] = 9;
System.out.println(original[0]); // 9
```

Para criar uma cópia independente, use `Arrays.copyOf`. A classe `Arrays` também oferece utilitários de ordenação, busca e exibição.

```java
import java.util.Arrays;

int[] numeros = {7, 2, 5};
int[] copia = Arrays.copyOf(numeros, numeros.length);
Arrays.sort(copia);
System.out.println(Arrays.toString(copia)); // [2, 5, 7]
```

`==` compara se duas referências apontam para o mesmo array. Use `Arrays.equals(a, b)` para comparar os elementos.

## Coleções

### List e ArrayList

`List` representa uma sequência ordenada que permite elementos repetidos. `ArrayList` é uma implementação de tamanho variável.

```java
import java.util.ArrayList;
import java.util.List;

List<String> nomes = new ArrayList<>();
nomes.add("Ana");
nomes.add("Bia");
nomes.add("Ana");

System.out.println(nomes.get(0)); // Ana
nomes.remove("Bia");
System.out.println(nomes.size()); // 2
```

Use tipos genéricos, como `List<String>`, para declarar que tipo de elemento a lista aceita. Para tipos primitivos, use os tipos empacotadores, como `Integer` e `Double`; o Java converte entre eles e os primitivos em muitos contextos.

Prefira declarar a variável pelo tipo da interface (`List`) e criar a instância com a implementação (`new ArrayList<>`). Isso facilita trocar a implementação no futuro.

### Set: elementos sem repetição

`Set` representa uma coleção sem elementos duplicados. `HashSet` é útil quando a ordem não importa e a busca por existência é frequente.

```java
import java.util.HashSet;
import java.util.Set;

Set<String> cursos = new HashSet<>();
cursos.add("Java");
cursos.add("Banco de Dados");
cursos.add("Java");

System.out.println(cursos.size()); // 2
System.out.println(cursos.contains("Java")); // true
```

`HashSet` não garante uma ordem estável de iteração. Se precisar preservar a ordem de inserção, considere `LinkedHashSet`. Se quiser manter elementos em ordem natural, considere `TreeSet`.

### Map: associação entre chave e valor

`Map` associa cada chave a um valor. As chaves são únicas; inserir outra entrada com a mesma chave substitui o valor anterior.

```java
import java.util.HashMap;
import java.util.Map;

Map<String, Double> precos = new HashMap<>();
precos.put("caderno", 18.50);
precos.put("caneta", 3.25);

System.out.println(precos.get("caderno"));
System.out.println(precos.containsKey("caneta"));
```

`get` retorna `null` quando a chave não existe. Verifique com `containsKey` ou use `getOrDefault` quando precisar de um valor alternativo.

### Escolher a estrutura adequada

Use um array quando o tamanho é conhecido e não precisa mudar. Use `List` quando a ordem importa e podem existir repetições. Use `Set` quando cada elemento deve aparecer uma única vez. Use `Map` quando cada valor precisa ser encontrado por uma chave.

Consulte os exercícios de [vetores](/exercicios/04_exercicios_vetores) e os [projetos práticos](/projetos/projetoA1/projetoA1) para aplicar esses conceitos em situações de programação.
