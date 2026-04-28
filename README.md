# Estudando Debug

Este é um projeto simples criado para demonstrar e praticar o uso do depurador (debugger) do VS Code. O objetivo é entender como pausar a execução do código, inspecionar variáveis, controlar o fluxo e utilizar as ferramentas de depuração.

## Conteúdo do projeto

O projeto contém um único arquivo JavaScript (`app.js`) com exemplos básicos de estruturas de controle de fluxo:

- **`for` loop**: demonstrado na função `calcularSoma`.
- **`switch` statement**: demonstrado na função `verificarNumero`.
- **`while` loop**: demonstrado na função `contarRegressiva`.

Além disso, inclui a configuração inicial para depuração no VS Code (`.vscode/launch.json`).

## Como usar para depurar

Siga os passos abaixo para explorar o depurador do VS Code com este projeto:

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/bernardooduarte/estudando-debug.git
   cd estudando-debug
   ```

2. **Abra no VS Code:**

   Abra a pasta `estudando-debug` no Visual Studio Code.

3. **Defina breakpoints:**

   - Abra o arquivo `app.js`.
   - Clique na margem esquerda (ao lado dos números das linhas) para adicionar pontos de parada (breakpoints) nas seguintes linhas:
     - `let soma = 0;` (dentro de `calcularSoma`)
     - `case (numero > 10):` (dentro de `verificarNumero`)
     - `while (contador > 0)` (dentro de `contarRegressiva`)

4. **Inicie a depuração:**

   - Vá para a visão **Run and Debug** (ícone de inseto com play) na barra lateral esquerda do VS Code.
   - Certifique-se de que **Launch Program** esteja selecionado no menu suspenso.
   - Clique no botão verde de **Play** (Iniciar Depuração).

5. **Explore as ferramentas do debugger:**

   Quando a execução pausar em um breakpoint, utilize as seguintes seções e controles:

   - **VARIABLES (Variáveis):** observe os valores das variáveis no escopo atual.
   - **WATCH (Observar):** adicione variáveis ou expressões para monitorar seus valores.
   - **CALL STACK (Pilha de Chamadas):** entenda a sequência de funções que levaram ao ponto atual.
   - **BREAKPOINTS (Pontos de Parada):** gerencie seus breakpoints.
   - **Barra de controle do debugger:**
     - **Continue (F5):** avança para o próximo breakpoint.
     - **Step Over (F10):** executa a linha atual e vai para a próxima.
     - **Step Into (F11):** entra em uma chamada de função.
     - **Step Out (Shift+F11):** sai da função atual.
     - **Restart (Ctrl+Shift+F5):** reinicia a sessão de depuração.
     - **Stop (Shift+F5):** encerra a depuração.

   Experimente usar `Step Over` dentro dos loops (`for` e `while`) e do `switch` para ver como os valores das variáveis mudam a cada passo.

## Estrutura do projeto

```text
.
├── .vscode/
│   └── launch.json    # Configurações de depuração do VS Code
├── app.js             # Código JavaScript com exemplos para depuração
└── README.md          # Este arquivo
```

## Contribuição

Sinta-se à vontade para clonar este repositório, experimentar e adicionar seus próprios exemplos para praticar a depuração.

## Licença

Este projeto está sob a licença MIT.
