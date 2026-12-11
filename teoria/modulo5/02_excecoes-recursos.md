# Exceções personalizadas e recursos

## Criar uma exceção personalizada

Uma exceção própria comunica uma condição específica do domínio. Estenda `Exception` para criar uma exceção verificada ou `RuntimeException` para criar uma não verificada.

```java
class SaldoInsuficienteException extends Exception {
    SaldoInsuficienteException(String mensagem) {
        super(mensagem);
    }
}

class Conta {
    private double saldo;

    Conta(double saldoInicial) {
        saldo = saldoInicial;
    }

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

class TesteConta {
    public static void main(String[] args) {
        Conta conta = new Conta(50);
        try {
            conta.sacar(80);
        } catch (SaldoInsuficienteException e) {
            System.out.println("Saque não realizado: " + e.getMessage());
        }
    }
}
```

Quem chama `sacar` decide como tratar `SaldoInsuficienteException`. Neste exemplo, `TesteConta` informa que o saque falhou. A exceção guarda uma mensagem e pode incluir campos adicionais se o domínio precisar de mais informações, como o saldo atual e o valor solicitado.

## try-with-resources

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

## Exercício de consolidação

Modifique o exemplo para ler duas linhas do arquivo. Depois, faça o programa lidar com um arquivo inexistente. Explique em uma frase quando o leitor é fechado e qual mensagem é exibida se ocorrer uma `IOException`. Inclua os dois casos nos testes.
