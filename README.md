# Little Steps

Protótipo da rotina da família. A criança vê o dia um passo de cada vez. Quem cuida confirma, acompanha a semana e combina a mesada.

É a versão web do hackathon, com as duas telas no mesmo app: computador e celular. Os dados ficam neste navegador.

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

No topo da página: **Celular**, **Computador** ou **Automático**. No automático, o layout acompanha a largura da janela.

## Telas

### Entrada

Maya, Leo ou a área de quem é responsável.

![Entrada do Little Steps, com Maya, Leo e a área dos responsáveis](docs/screenshots/01-entrada.png)

### Meu dia

A próxima atividade em destaque, o relógio da tarde e a rotina de manhã, tarde e noite. A escola entra na mesma linha.

![Meu dia da Maya no computador, com escovar os dentes em destaque](docs/screenshots/02-meu-dia.png)

### Tarefa guiada

Etapas, relógio e o botão de ajuda. Pedir ajuda não tira pontos.

![Tarefa de escovar os dentes, com o relógio e as quatro etapas](docs/screenshots/03-tarefa.png)

### Progresso e mesada

O nível mostra a habilidade. O valor combinado da semana não depende das tarefas. O cofrinho enche quando a família confirma.

![Progresso da Maya, com as habilidades e o cofrinho da mesada](docs/screenshots/05-progresso.png)

### Painel da semana

Feito, pendente e o que espera confirmação. Dá para trocar de filho.

![Painel da semana da Maya, com a fila de confirmação](docs/screenshots/04-semana.png)

### Celular

A mesma rotina, com uma coisa maior por vez e a navegação embaixo.

![Meu dia da Maya dentro da moldura de celular](docs/screenshots/06-celular.png)

## Stack

Next.js 15, React 19 e JavaScript. Sem backend: o estado fica no `localStorage`.
