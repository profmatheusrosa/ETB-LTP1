# Módulo 2: Programação Orientada a Objetos

Este módulo apresenta os elementos centrais da programação orientada a objetos (POO) em Java. Você vai modelar entidades com classes, criar objetos e organizar responsabilidades com encapsulamento, herança, polimorfismo, classes abstratas e interfaces.

## Classes e objetos

### Abstração e modelagem

Abstrair é selecionar as características relevantes de uma entidade para resolver um problema. Um sistema de biblioteca pode representar um livro com título, autor e disponibilidade. Não precisa representar todas as propriedades de um livro físico.

Uma classe descreve um tipo de entidade. Ela define os dados e operações que seus objetos terão. Um objeto é uma instância concreta dessa classe, criada durante a execução do programa.

```java
class Livro {
    String titulo;
    String autor;
    boolean disponivel;
}
```

Ao planejar uma classe, identifique o que ela representa, quais dados precisa guardar e quais ações deve oferecer. Cada classe deve ter uma responsabilidade compreensível.

### Classes, objetos e referências

A declaração de uma variável de classe não cria automaticamente o objeto. O operador `new` reserva e inicializa uma instância.

```java
class Livro {
    String titulo;

    void exibirTitulo() {
        System.out.println(titulo);
    }
}

public class TesteLivro {
    public static void main(String[] args) {
        Livro primeiro = new Livro();
        primeiro.titulo = "O cortiço";
        primeiro.exibirTitulo();
    }
}
```

`primeiro` é uma referência ao objeto. Duas variáveis podem apontar para a mesma instância. Atribuir uma referência a outra variável não copia o objeto.

### Atributos e métodos

Atributos armazenam o estado de cada objeto. Métodos definem comportamentos e podem ler ou alterar esse estado.

```java
class Conta {
    String titular;
    double saldo;

    void depositar(double valor) {
        if (valor > 0) {
            saldo += valor;
        }
    }

    boolean sacar(double valor) {
        if (valor <= 0 || valor > saldo) {
            return false;
        }
        saldo -= valor;
        return true;
    }
}
```

Parâmetros recebem valores para uma chamada. O tipo de retorno indica o resultado produzido pelo método; `void` significa que ele não retorna um valor. Prefira nomes que expressem a ação, como `depositar` ou `calcularMedia`.

### Construtores e inicialização

O construtor prepara um objeto para uso. Seu nome é igual ao da classe e ele não declara tipo de retorno. Se nenhum construtor for escrito, o Java fornece um construtor sem parâmetros. Depois que um construtor próprio é declarado, esse construtor padrão deixa de ser criado automaticamente.

```java
class Produto {
    String nome;
    double preco;

    Produto(String nome, double preco) {
        this.nome = nome;
        this.preco = preco;
    }
}

Produto caderno = new Produto("Caderno", 18.50);
```

`this` indica o objeto atual. É útil quando um parâmetro tem o mesmo nome do atributo. Uma classe pode ter mais de um construtor, desde que as listas de parâmetros sejam diferentes. Isso se chama sobrecarga.

Valide os dados recebidos durante a construção quando um objeto não puder existir em um estado inválido. Por exemplo, um preço não deve ser negativo.

### Membros de instância e membros estáticos

Cada objeto tem sua própria cópia dos atributos de instância. Um membro `static` pertence à classe e é compartilhado entre todas as instâncias.

```java
class Aluno {
    private static int totalDeAlunos = 0;
    private final int matricula;

    Aluno(int matricula) {
        this.matricula = matricula;
        totalDeAlunos++;
    }

    static int getTotalDeAlunos() {
        return totalDeAlunos;
    }
}
```

Acesse membros estáticos pelo nome da classe, como `Aluno.getTotalDeAlunos()`. Um método estático não tem `this` e não acessa diretamente atributos de instância, pois pode ser chamado sem um objeto.

Use `static` para dados ou operações realmente compartilhados. Não transforme em estático um atributo que descreve cada instância.

### Encapsulamento e validação

Encapsulamento protege o estado interno e define como outras classes podem interagir com o objeto. Em Java, é comum tornar atributos `private` e expor operações públicas que preservam as regras da classe.

```java
class Termostato {
    private double temperatura;

    public double getTemperatura() {
        return temperatura;
    }

    public void setTemperatura(double temperatura) {
        if (temperatura < -50 || temperatura > 50) {
            throw new IllegalArgumentException("Temperatura fora do intervalo");
        }
        this.temperatura = temperatura;
    }
}
```

`private` restringe o acesso à própria classe. `public` permite o acesso externo. Os modificadores `protected` e o acesso padrão permitem outras regras de visibilidade, usadas conforme a organização dos pacotes e da herança.

Getters e setters não são obrigatórios para todo atributo. Forneça apenas as operações que fazem sentido para o modelo. Uma classe imutável, por exemplo, pode oferecer apenas leitura.

## Herança e polimorfismo

### Herança e especialização

Herança permite criar uma classe mais específica a partir de outra. A subclasse herda os membros acessíveis da superclasse e pode acrescentar ou especializar comportamentos. Java permite uma única superclasse direta.

```java
class ContaBancaria {
    protected double saldo;

    public void depositar(double valor) {
        if (valor > 0) saldo += valor;
    }
}

class ContaPoupanca extends ContaBancaria {
    public void aplicarRendimento(double taxa) {
        if (taxa > 0) saldo += saldo * taxa;
    }
}
```

`extends` declara a relação de herança. `super(...)` chama um construtor da superclasse e precisa ser a primeira instrução do construtor da subclasse. Use herança quando a relação “é um tipo de” representar o domínio. Se a classe apenas usa outra, composição costuma ser mais adequada.

### Polimorfismo e sobrescrita

Polimorfismo permite tratar instâncias de classes diferentes por um tipo comum. A implementação executada depende do tipo real do objeto.

```java
class Pagamento {
    public double calcularTaxa() {
        return 0;
    }
}

class PagamentoCartao extends Pagamento {
    @Override
    public double calcularTaxa() {
        return 2.5;
    }
}

Pagamento pagamento = new PagamentoCartao();
System.out.println(pagamento.calcularTaxa()); // Executa a versão da subclasse.
```

A anotação `@Override` pede ao compilador que confirme a sobrescrita. Sobrescrever significa redefinir, na subclasse, um método herdado com assinatura compatível. Sobrecarga significa declarar métodos de mesmo nome com parâmetros diferentes. São conceitos distintos.

## Abstrações e contratos

### Classes abstratas

Uma classe abstrata representa uma ideia geral que não deve ser instanciada diretamente. Pode combinar métodos concretos, atributos e métodos abstratos, que as subclasses precisam implementar.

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

### Interfaces e contratos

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

Interfaces podem declarar métodos abstratos e também métodos `default` ou `static`. Use uma interface para representar uma capacidade ou contrato que diferentes classes podem cumprir. A lista de exercícios de [classes e objetos](/exercicios/05_exercicios_classes_objetos), [métodos](/exercicios/06_exercicios_metodos), [construtores](/exercicios/07_construtores), [encapsulamento](/exercicios/08_encapsulamento), [herança](/exercicios/09_heranca), [polimorfismo](/exercicios/10_polimorfismo), [classes abstratas](/exercicios/11_classes_abstratas) e [interfaces](/exercicios/12_interfaces) traz práticas para esses conceitos.

### Como escolher a relação entre classes

Use uma classe concreta quando o conceito puder ser instanciado diretamente. Use uma classe abstrata quando existir uma base comum com estado ou comportamento compartilhado. Use uma interface quando precisar definir um contrato que possa ser implementado por tipos diferentes.

Prefira composição quando um objeto contém ou utiliza outro sem que exista uma relação de especialização. Essa escolha reduz dependências desnecessárias e facilita mudanças no modelo.
