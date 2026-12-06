# ETB-LTP1
Este repositório contém materiais e orientações para a disciplina LTP1 (Linguagens e Técnicas de Programação 1) da ETB. Aqui você encontrará slides das aulas, tópicos abordados, e datas de avaliações.

## Slides das aulas
https://abre.ai/etb-ltp1-slides

## Conteúdo
| **Tópicos Principais**        | **Subtópicos**                      | **Detalhes**                                                   |
|-------------------------------|--------------------------------------|----------------------------------------------------------------|
| **1. Elementos Básicos da Linguagem** | 1.1 Tipos Primitivos | Inteiros, ponto flutuante, caracteres, booleanos |
|                               | 1.2 Classe String | Manipulação de strings, métodos da classe String |
|                               | 1.3 Operadores | Aritméticos, lógicos, relacionais e ternário |
| **2. Estruturas de Controle** | 2.1 Estruturas de Seleção | if, else, switch |
|                               | 2.2 Estruturas de Múltiplas Escolhas | switch-case |
|                               | 2.3 Estruturas de Repetição | for, while, do-while |
| **3. Programação Orientada a Objetos** | 3.1 Abstração | Conceito de abstração, exemplos práticos |
|                               | 3.2 Classes e Objetos | Definição de classes, criação de objetos |
|                               | 3.3 Atributos e Métodos | Declaração e uso de atributos e métodos |
|                               | 3.4 Membros Estáticos | Uso de static em atributos e métodos |
|                               | 3.5 Construtores | Definição e uso de construtores |
|                               | 3.6 Herança | Conceito, superclasses e subclasses |
|                               | 3.7 Polimorfismo | Sobrescrita e sobrecarga de métodos |
|                               | 3.8 Encapsulamento | Modificadores de acesso, getters e setters |
| **4. Arrays e Coleções de Objetos** | 4.1 Arrays | Declaração, inicialização e manipulação de arrays |
|                               | 4.2 Coleções de Objetos | List, Set, Map, e suas implementações |
| **5. Manipulação de String**  | 5.1 Métodos da Classe String | concat, substring, replace, etc. |
|                               | 5.2 StringBuilder e StringBuffer | Manipulação eficiente de strings | 

## Avaliações
- **A1** - 26/03
- **A2** - 30/05
- **A3** - 25/06

## Site do curso (VitePress)

O conteúdo deste repositório também é publicado como um site com VitePress. Para executar localmente:

```bash
npm install
npm run docs:dev
```

A cada `git push` para a branch `main` que inclua alterações em arquivos Markdown, o GitHub Actions compila e publica o site no GitHub Pages. Para que o site reflita alterações feitas no seu computador, ainda é necessário enviá-las ao GitHub com `git push`.
