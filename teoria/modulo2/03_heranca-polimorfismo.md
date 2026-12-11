# Herança e polimorfismo

## Herança e especialização

Herança permite criar uma classe mais específica a partir de outra. A subclasse herda os membros acessíveis da superclasse e pode acrescentar ou especializar comportamentos. Java permite uma única superclasse direta.

```java
class ContaBancaria {
    private double saldo;

    public void depositar(double valor) {
        if (valor > 0) saldo += valor;
    }

    public double getSaldo() {
        return saldo;
    }
}

class ContaPoupanca extends ContaBancaria {
    public void aplicarRendimento(double taxa) {
        if (taxa > 0) depositar(getSaldo() * taxa);
    }
}
```

`extends` declara a relação de herança. `super(...)` chama um construtor da superclasse e precisa ser a primeira instrução do construtor da subclasse. O saldo permanece privado; a subclasse altera esse estado por operações oferecidas pela superclasse. Use herança quando a relação “é um tipo de” representar o domínio. Se a classe apenas usa outra, composição costuma ser mais adequada.

## Polimorfismo e sobrescrita

Polimorfismo permite tratar instâncias de classes diferentes por um tipo comum. A implementação executada depende do tipo real do objeto.

```java
class Pagamento {
    public double calcularTaxa(double valor) {
        return 0;
    }
}

class PagamentoCartao extends Pagamento {
    @Override
    public double calcularTaxa(double valor) {
        return valor * 0.025;
    }
}

class PagamentoPix extends Pagamento {
    @Override
    public double calcularTaxa(double valor) {
        return 0;
    }
}

Pagamento[] pagamentos = {new PagamentoCartao(), new PagamentoPix()};
for (Pagamento pagamento : pagamentos) {
    System.out.println(pagamento.calcularTaxa(100)); // Executa a versão de cada subclasse.
}
```

A anotação `@Override` pede ao compilador que confirme a sobrescrita. Sobrescrever significa redefinir, na subclasse, um método herdado com assinatura compatível. Sobrecarga significa declarar métodos de mesmo nome com parâmetros diferentes. São conceitos distintos.
