# Jogo de Adivinhar o Número

Um jogo simples em que a pessoa tenta descobrir o número secreto escolhido pelo computador.

## Como jogar

Abra `index.html` em um navegador. O jogo escolhe um número inteiro entre 1 e 10. Você tem cinco tentativas; depois de cada palpite válido, recebe uma dica dizendo se o número secreto é maior ou menor. Entradas inválidas não gastam tentativas.

O jogo termina quando você acerta ou usa as cinco tentativas. Se quiser jogar de novo, clique em **Jogar novamente**.

## Arquivos

- `index.html` contém a estrutura da página.
- `style.css` controla a aparência.
- `script.js` escolhe o número, valida os palpites, conta as tentativas e atualiza o resultado.

## Lógica do jogo

1. O JavaScript sorteia um número de 1 a 10.
2. Quando a pessoa envia o formulário, o programa verifica se o palpite é um número inteiro dentro do intervalo.
3. Um palpite válido aumenta o contador de tentativas.
4. O programa compara o palpite com o número secreto e mostra uma dica ou o resultado final.
5. Ao terminar, o botão **Jogar novamente** sorteia outro número e reinicia as tentativas.
