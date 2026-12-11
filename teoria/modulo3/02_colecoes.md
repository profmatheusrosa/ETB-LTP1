# Coleções

## List e ArrayList

`List` representa uma sequência ordenada que permite elementos repetidos. `ArrayList` é uma implementação de tamanho variável.

Tipos genéricos, como `List<String>`, declaram que tipo de elemento a coleção aceita. Para armazenar valores primitivos, use tipos empacotadores, como `Integer` e `Double`; o Java converte entre eles e os tipos primitivos em muitos contextos.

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

Prefira declarar a variável pelo tipo da interface (`List`) e criar a instância com a implementação (`new ArrayList<>`). Isso facilita trocar a implementação no futuro.

## Set: elementos sem repetição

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

## Map: associação entre chave e valor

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

## Escolher a estrutura adequada

Use um array quando o tamanho é conhecido e não precisa mudar. Use `List` quando a ordem importa e podem existir repetições. Use `Set` quando cada elemento deve aparecer uma única vez. Use `Map` quando cada valor precisa ser encontrado por uma chave.

## Prática: selecionar uma estrutura

Para cada situação, escolha entre array, `List`, `Set` e `Map` e justifique sua decisão:

* Guardar as notas de uma turma cujo número de estudantes foi informado no início.
* Manter uma lista de tarefas na ordem em que foram adicionadas, permitindo tarefas repetidas.
* Registrar cada código de disciplina uma única vez.
* Consultar o preço de um produto a partir do nome cadastrado.

Depois, escreva um pequeno programa que implemente duas situações. Mostre pelo menos uma operação de inserção, uma consulta e um caso em que a estrutura rejeita ou substitui um valor repetido. Use os [exercícios de vetores](/exercicios/04_exercicios_vetores) e os [projetos práticos](/projetos/projetoA1/projetoA1) como prática complementar.
