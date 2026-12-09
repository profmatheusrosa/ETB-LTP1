# Classes e objetos

## Abstração e modelagem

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

## Classes, objetos e referências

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

## Atributos e métodos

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

## Construtores e inicialização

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

## Membros de instância e membros estáticos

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

## Encapsulamento e validação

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
