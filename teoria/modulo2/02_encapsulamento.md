# Encapsulamento e validação

Encapsulamento define como outras partes do programa podem consultar ou modificar o estado de um objeto. Ele reúne dados e operações e protege as regras que precisam permanecer verdadeiras.

Nos exemplos de classes e objetos, os atributos ficaram acessíveis para simplificar a apresentação inicial. Agora, o atributo `temperatura` é privado e só pode ser alterado por uma operação que valida o valor recebido.

```java
class Termostato {
    private double temperatura;

    Termostato(double temperaturaInicial) {
        setTemperatura(temperaturaInicial);
    }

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

`private` restringe o acesso à própria classe. `public` permite que outras classes usem a operação. `protected` e o acesso padrão têm regras próprias, relacionadas à herança e aos pacotes.

Getters e setters não são obrigatórios para todos os atributos. Crie apenas operações que façam sentido para o modelo. Um setter que aceita qualquer valor pode permitir um estado inválido; por isso, valide os dados ou ofereça uma ação que represente a regra do domínio.

---

[← Página anterior](./01_classes-objetos.md) · [Próxima página →](./03_heranca-polimorfismo.md)
