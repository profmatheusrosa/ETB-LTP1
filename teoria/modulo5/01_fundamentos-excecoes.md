# Fundamentos e tratamento de exceções

## Erros, exceções e hierarquia

Na hierarquia Java, `Throwable` é a classe-base. Seus dois ramos principais são `Error` e `Exception`. `Error` representa problemas graves da JVM ou do ambiente, que aplicações comuns geralmente não tentam recuperar. `Exception` representa situações que o programa pode tratar.

Exceções verificadas, como `IOException`, precisam ser capturadas ou declaradas com `throws`. Exceções não verificadas descendem de `RuntimeException`; o compilador não exige tratamento. `NullPointerException`, `IllegalArgumentException` e `IndexOutOfBoundsException` são exemplos.

Uma exceção não verificada pode apontar para um defeito do programa ou para uma entrada inválida. O tratamento deve estar no nível que consegue tomar uma decisão útil, não em todo método indiscriminadamente.

## Capturar exceções com try e catch

O bloco `try` contém uma operação que pode falhar. Um ou mais blocos `catch` especificam como tratar tipos de exceção.

```java
String entrada = "42";

try {
    int numero = Integer.parseInt(entrada);
    System.out.println("Dobro: " + (numero * 2));
} catch (NumberFormatException e) {
    System.out.println("Digite um número inteiro válido.");
}
```

Capture o tipo mais específico que você sabe tratar. Evite capturar `Exception` apenas para esconder qualquer falha. Uma mensagem ao usuário deve ser compreensível; detalhes técnicos podem ser registrados para diagnóstico quando o sistema tiver um mecanismo de log.

## finally e ordem dos tratamentos

`finally` executa após o `try` e os `catch`, inclusive quando ocorre uma exceção, com poucas situações excepcionais da JVM. É usado para ações que precisam acontecer independentemente do resultado.

```java
try {
    System.out.println("Executando operação");
} catch (IllegalArgumentException e) {
    System.out.println("Parâmetro inválido");
} finally {
    System.out.println("Fim da tentativa");
}
```

Quando vários `catch` são usados, coloque primeiro os tipos mais específicos e depois os mais gerais. Um bloco para a superclasse não pode vir antes de um bloco para uma subclasse, pois o mais específico ficaria inalcançável.

## Lançar e declarar exceções

`throw` lança uma instância de exceção. `throws` declara que um método pode propagar uma exceção verificada para quem o chamou.

```java
static double calcularMedia(double soma, int quantidade) {
    if (quantidade <= 0) {
        throw new IllegalArgumentException("A quantidade deve ser positiva");
    }
    return soma / quantidade;
}
```

Use `IllegalArgumentException` quando um argumento não atende ao contrato do método. Use `IllegalStateException` quando a operação não pode ser executada por causa do estado atual do objeto. Mensagens devem indicar a regra violada.
