# Abstrações e contratos

## Classes abstratas

Uma classe abstrata representa uma ideia geral que não deve ser instanciada diretamente. Pode combinar métodos concretos, atributos e métodos abstratos, que as subclasses precisam implementar. Aqui, “abstrata” é um recurso da linguagem Java; na página de classes e objetos, “abstração” significa selecionar características relevantes ao modelar um problema.

```java
abstract class Forma {
    public abstract double calcularArea();

    public void exibirArea() {
        System.out.println("Área: " + calcularArea());
    }
}

class Retangulo extends Forma {
    private final double largura;
    private final double altura;

    Retangulo(double largura, double altura) {
        this.largura = largura;
        this.altura = altura;
    }

    @Override
    public double calcularArea() {
        return largura * altura;
    }
}
```

Uma subclasse concreta deve implementar todos os métodos abstratos herdados. Use uma classe abstrata quando tipos relacionados compartilham estado ou implementação.

## Interfaces e contratos

Uma interface descreve operações que uma classe se compromete a oferecer. Uma classe pode implementar mais de uma interface, o que permite combinar contratos sem herança múltipla de classes.

```java
interface Descontavel {
    double calcularDesconto();
}

class Produto implements Descontavel {
    private final double preco;

    Produto(double preco) {
        this.preco = preco;
    }

    @Override
    public double calcularDesconto() {
        return preco * 0.10;
    }
}
```

Interfaces podem declarar métodos abstratos e também métodos `default` ou `static`. Use uma interface para representar uma capacidade ou contrato que diferentes classes podem cumprir.

## Como escolher a relação entre classes

Use uma classe concreta quando o conceito puder ser instanciado diretamente. Use uma classe abstrata quando existir uma base comum com estado ou comportamento compartilhado. Use uma interface quando precisar definir um contrato que possa ser implementado por tipos diferentes.

Prefira composição quando um objeto contém ou utiliza outro sem que exista uma relação de especialização. Essa escolha reduz dependências desnecessárias e facilita mudanças no modelo.

## Praticar os conceitos de POO

Use os exercícios de [classes e objetos](/exercicios/05_exercicios_classes_objetos), [métodos](/exercicios/06_exercicios_metodos), [construtores](/exercicios/07_construtores), [encapsulamento](/exercicios/08_encapsulamento), [herança](/exercicios/09_heranca), [polimorfismo](/exercicios/10_polimorfismo), [classes abstratas](/exercicios/11_classes_abstratas) e [interfaces](/exercicios/12_interfaces) em paralelo às seções correspondentes do módulo.
