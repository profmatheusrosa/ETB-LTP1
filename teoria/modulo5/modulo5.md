# Módulo 5: Exceções e Validação de Dados

Exceções representam situações que interrompem o fluxo normal de execução. Tratá-las corretamente ajuda a separar os caminhos de sucesso e de erro e a preservar as regras do programa. Este módulo também prepara para os projetos de avaliação que usam exceções personalizadas.

## Fundamentos e tratamento de exceções

### Erros, exceções e hierarquia

Na hierarquia Java, `Throwable` é a classe-base. Seus dois ramos principais são `Error` e `Exception`. `Error` representa problemas graves da JVM ou do ambiente, que aplicações comuns geralmente não tentam recuperar. `Exception` representa situações que o programa pode tratar.

Exceções verificadas, como `IOException`, precisam ser capturadas ou declaradas com `throws`. Exceções não verificadas descendem de `RuntimeException`; o compilador não exige tratamento. `NullPointerException`, `IllegalArgumentException` e `IndexOutOfBoundsException` são exemplos.

Uma exceção não verificada pode apontar para um defeito do programa ou para uma entrada inválida. O tratamento deve estar no nível que consegue tomar uma decisão útil, não em todo método indiscriminadamente.

### Capturar exceções com try e catch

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

### finally e ordem dos tratamentos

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

### Lançar e declarar exceções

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

## Exceções personalizadas e recursos

### Criar uma exceção personalizada

Uma exceção própria comunica uma condição específica do domínio. Estenda `Exception` para criar uma exceção verificada ou `RuntimeException` para criar uma não verificada.

```java
class SaldoInsuficienteException extends Exception {
    SaldoInsuficienteException(String mensagem) {
        super(mensagem);
    }
}

class Conta {
    private double saldo;

    void sacar(double valor) throws SaldoInsuficienteException {
        if (valor <= 0) {
            throw new IllegalArgumentException("O valor deve ser positivo");
        }
        if (valor > saldo) {
            throw new SaldoInsuficienteException("Saldo insuficiente para o saque");
        }
        saldo -= valor;
    }
}
```

Quem chama `sacar` precisa decidir como tratar `SaldoInsuficienteException`. A exceção guarda uma mensagem e pode incluir campos adicionais se o domínio precisar de mais informações, como o saldo atual e o valor solicitado.

### try-with-resources

Use `try-with-resources` para objetos que implementam `AutoCloseable`, como leitores de arquivos. O Java fecha o recurso ao terminar o bloco, mesmo quando uma exceção acontece.

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

try (BufferedReader leitor = new BufferedReader(new FileReader("dados.txt"))) {
    System.out.println(leitor.readLine());
} catch (IOException e) {
    System.out.println("Não foi possível ler o arquivo.");
}
```

Para `Scanner` ligado ao teclado em programas pequenos, feche-o quando não houver mais leituras. Em aplicações maiores, avalie a propriedade do fluxo antes de fechar um `Scanner`, pois fechá-lo também fecha a entrada subjacente.

## Validação de dados e aplicação em projetos

### Validar sem usar exceções como controle normal

Valide dados externos antes de executar operações que dependem deles. Use condições comuns para resultados esperados, como uma opção de menu inválida. Reserve exceções para condições excepcionais ou para indicar que um contrato foi violado.

```java
if (opcao < 0 || opcao > 3) {
    System.out.println("Opção inexistente. Escolha de 0 a 3.");
} else {
    executarOpcao(opcao);
}
```

Não use um `try/catch` vazio. Ele elimina a informação sobre o erro e torna o comportamento difícil de entender. Se não puder resolver a exceção naquele nível, permita que ela seja propagada ou converta-a preservando a causa.

### Aplicação nos projetos

Nos projetos de orientação a objetos, valide argumentos em construtores e métodos. Em projetos que exigem exceções personalizadas, crie uma classe de exceção para cada regra específica do domínio e capture-a no ponto em que o programa puder informar o problema ou pedir nova entrada.

Os [projetos práticos da A3](/projetos/projetoA3/projetoA3a) aplicam POO, coleções e exceções personalizadas. Use o [módulo de orientação a objetos](/teoria/modulo2/modulo2) e o [módulo de arrays e coleções](/teoria/modulo3/modulo3) como pré-requisitos.
