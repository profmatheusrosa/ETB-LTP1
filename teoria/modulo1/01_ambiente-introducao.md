# Seção 1: Preparando o Terreno - Ambiente e Introdução

Antes de escrevermos nossa primeira linha de código Java, precisamos garantir que nosso computador esteja pronto.

## 1.1 Entendendo o Ecossistema Java: JDK, JRE e JVM

É comum ouvir esses três acrônimos. Vamos entendê-los:

*   **JVM (Java Virtual Machine - Máquina Virtual Java):** É o "coração" do Java. A JVM é um ambiente de execução que interpreta o código Java compilado (bytecode) e o traduz para instruções que o seu sistema operacional específico entende. É isso que garante a portabilidade do Java (`Write Once, Run Anywhere` - Escreva uma vez, Rode em qualquer lugar). Você não interage diretamente com a JVM, mas ela está sempre lá quando você executa um programa Java.
*   **JRE (Java Runtime Environment - Ambiente de Execução Java):** É um pacote que contém tudo o que é necessário para *executar* aplicações Java já compiladas. Inclui a JVM e bibliotecas Java essenciais (Java Class Libraries). Se você é apenas um usuário que quer rodar um programa Java, o JRE é suficiente.
*   **JDK (Java Development Kit - Kit de Desenvolvimento Java):** É o pacote completo para *desenvolvedores* Java. Ele inclui tudo o que o JRE tem (JVM + bibliotecas) e adiciona as ferramentas necessárias para *desenvolver* aplicações Java, como o compilador (`javac`), o depurador (`jdb`), e outras utilidades. **É o JDK que precisamos instalar.**

## 1.2 Instalação do JDK (Java Development Kit)

1.  **Download:**
    *   Acesse o site oficial da Oracle ([https://www.oracle.com/java/technologies/downloads/](https://www.oracle.com/java/technologies/downloads/)) ou uma distribuição OpenJDK como a Adoptium ([https://adoptium.net/](https://adoptium.net/)).
    *   **Recomendação:** Para iniciantes, a versão LTS (Long-Term Support) mais recente (como Java 17 ou 21 no momento da escrita) é uma ótima escolha, pois oferece estabilidade e suporte prolongado.
    *   Escolha o instalador adequado para o seu sistema operacional (Windows, macOS, Linux).
2.  **Instalação:**
    *   Execute o instalador baixado.
    *   Siga as instruções na tela. Geralmente, aceitar as opções padrão é suficiente. Anote o diretório onde o JDK foi instalado (ex.: `C:\Program Files\Java\jdk-17` ou `/usr/lib/jvm/jdk-17`).
3.  **Verificação:**
    *   Abra um terminal ou prompt de comando.
    *   Digite `java -version` e pressione Enter.
    *   Digite `javac -version` e pressione Enter.
    *   Se ambos os comandos exibirem a versão do JDK que você acabou de instalar, a instalação foi bem-sucedida! Caso contrário, você precisará configurar as variáveis de ambiente.

## 1.3 Configuração de Variáveis de Ambiente (Principalmente Windows)

**Por que configurar?** As variáveis de ambiente dizem ao sistema operacional onde encontrar os executáveis do Java (como `java` para executar e `javac` para compilar) a partir de qualquer diretório no seu terminal.

1.  **Acesse as Variáveis de Ambiente:**
    *   **Windows:** Pesquise por "Editar as variáveis de ambiente do sistema" no menu Iniciar. Clique no botão "Variáveis de Ambiente...".
    *   **macOS/Linux:** Geralmente, a configuração é feita editando arquivos como `.bash_profile`, `.zshrc` ou `/etc/environment`. Os instaladores `.pkg` (macOS) ou gerenciadores de pacotes (Linux) costumam fazer isso automaticamente.
2.  **Configure `JAVA_HOME` (Variável do Sistema):**
    *   Clique em "Novo..." na seção "Variáveis do sistema".
    *   Nome da variável: `JAVA_HOME`
    *   Valor da variável: O caminho completo para o diretório de instalação do JDK (o que você anotou antes, ex.: `C:\Program Files\Java\jdk-17`).
3.  **Atualize a Variável `Path` (Variável do Sistema):**
    *   Encontre a variável `Path` na lista de "Variáveis do sistema" e clique em "Editar...".
    *   Clique em "Novo" e adicione a seguinte entrada: `%JAVA_HOME%\bin` (No Windows. Em Linux/macOS seria algo como `$JAVA_HOME/bin`).
    *   Clique em "OK" em todas as janelas para salvar.
4.  **Verificação (Novamente):** Abra um **novo** terminal/prompt de comando (é importante abrir um novo para carregar as novas variáveis) e execute `java -version` e `javac -version` novamente. Agora deve funcionar.

## 1.4 Escolhendo uma IDE (Ambiente de Desenvolvimento Integrado)

Embora você possa escrever código Java em um editor de texto simples e compilar/executar pelo terminal, usar uma IDE torna o desenvolvimento muito mais produtivo. Uma IDE oferece:

*   **Editor de Código Inteligente:** Com destaque de sintaxe, autocompletar, sugestões e refatoração.
*   **Compilação e Execução Integradas:** Compile e execute seu código com um clique.
*   **Depuração (Debugging):** Ferramentas para encontrar e corrigir erros passo a passo.
*   **Gerenciamento de Projetos:** Organização de arquivos e dependências.

**Opções Populares (Gratuitas):**

*   **Visual Studio Code (VS Code):** Leve, extensível (requer a instalação do "Extension Pack for Java"). Ótimo para iniciantes e projetos variados.
*   **IntelliJ IDEA Community Edition:** Poderosa, muito popular no mundo Java profissional. Excelente para projetos Java maiores.
*   **Eclipse IDE for Java Developers:** Outra IDE robusta e tradicional, muito utilizada academicamente e em empresas.

**Recomendação:** Comece com o VS Code pela sua simplicidade ou experimente o IntelliJ IDEA Community if preferir uma experiência mais focada em Java desde o início.

## 1.5 Seu Primeiro Programa: "Hello, World!"

Vamos criar e entender o programa mais clássico da programação.

1.  **Crie o Arquivo:** Abra sua IDE ou um editor de texto simples. Crie um novo arquivo chamado `HelloWorld.java` (o nome do arquivo **deve** ser exatamente igual ao nome da classe pública, incluindo maiúsculas e minúsculas).
2.  **Digite o Código:**
    ```java
    /**
     * Este é um exemplo clássico de "Hello, World!" em Java.
     * Ele demonstra a estrutura básica de um programa Java.
     */
    public class HelloWorld { // Declaração da classe pública 'HelloWorld'

        // O método 'main' é o ponto de entrada para a execução do programa.
        // Todo programa Java executável precisa ter um método main como este.
        public static void main(String[] args) {

            // 'System.out.println' é usado para imprimir texto no console.
            // 'println' adiciona uma nova linha ao final da saída.
            System.out.println("Hello, World!");

        } // Fim do método main

    } // Fim da classe HelloWorld
    ```
3.  **Entendendo o Código:**
    *   `/** ... */`: Bloco de comentário Javadoc (explicaremos mais tarde).
    *   `//`: Comentário de linha única. Ignorado pelo compilador.
    *   `public class HelloWorld`: Define uma classe chamada `HelloWorld`. Em Java, todo código reside dentro de classes. `public` significa que esta classe pode ser acessada por qualquer outra classe.
    *   `public static void main(String[] args)`: Este é o método principal.
        *   `public`: Pode ser chamado de fora da classe.
        *   `static`: Pode ser executado sem criar um objeto da classe `HelloWorld`. A JVM o chama diretamente.
        *   `void`: Indica que o método não retorna nenhum valor.
        *   `main`: Nome padrão que a JVM procura para iniciar a execução.
        *   `(String[] args)`: Define um parâmetro chamado `args`, que é um array de Strings. Ele pode receber argumentos passados pela linha de comando (veremos isso mais tarde).
    *   `System.out.println("Hello, World!");`:
        *   `System`: Uma classe pré-definida do Java que contém facilidades do sistema.
        *   `out`: Um objeto dentro de `System` que representa a saída padrão (geralmente o console/terminal).
        *   `println()`: Um método do objeto `out` que imprime o texto fornecido (entre aspas) seguido por uma quebra de linha.

4.  **Compilação e Execução (Via Terminal):**
    *   Navegue pelo terminal até o diretório onde você salvou `HelloWorld.java`.
    *   **Compilar:** Digite `javac HelloWorld.java` e pressione Enter. Se não houver erros, isso criará um novo arquivo chamado `HelloWorld.class`. Este arquivo contém o *bytecode* Java, que a JVM pode entender.
    *   **Executar:** Digite `java HelloWorld` (sem `.class`) e pressione Enter.
    *   **Saída Esperada:** `Hello, World!` será impresso no seu terminal.

5.  **Compilação e Execução (Via IDE):**
    *   A maioria das IDEs tem um botão "Run" (geralmente um ícone de triângulo verde ▶️).
    *   Clique com o botão direito no arquivo `HelloWorld.java` ou dentro do editor e procure por uma opção como "Run 'HelloWorld.main()'".
    *   A IDE compilará e executará o código para você, exibindo a saída em um painel de console integrado.

## ✨ Prática 1.1 ✨

1.  Certifique-se de que seu JDK está instalado e configurado corretamente (`java -version`, `javac -version`).
2.  Crie, compile e execute o programa `HelloWorld.java` usando o terminal.
3.  Tente executar o mesmo programa usando uma IDE de sua escolha.
4.  Modifique a mensagem dentro de `System.out.println()` para exibir seu nome e execute novamente.

---

[← Página anterior](./modulo1.md) · [Próxima página →](./02_elementos-basicos.md)
