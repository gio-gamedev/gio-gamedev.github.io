import type { L } from './types';

export type PracticeBlock =
  | { kind: 'list'; title: L; items: L<string[]> }
  /** One filled-in document, such as a bug report. A row with several lines is a numbered list. */
  | { kind: 'sheet'; title: L; rows: { label: L; value: L<string[]> }[] }
  | { kind: 'table'; title: L; head: L<string[]>; rows: L<string[]>[] };

export type PracticeArea = { id: string; title: L; summary: L; tools?: string[]; blocks: PracticeBlock[] };

/**
 * The page "QA process", one area per subject, in the order of the work: plan first, then report. The bugs, the crash, the plan and the uses of AI were
 * confirmed by Giovanni on 2026-12-26. Never invent a situation, a number or a result here, and never
 * name the game or the client.
 */
export const practiceAreas: PracticeArea[] = [
  {
    id: 'test-cases',
    title: { en: 'Test cases and regression', pt: 'Casos de teste e regressão' },
    summary: {
      en: 'Cases written from the GDD and the risks, with smoke and regression before a build goes out.',
      pt: 'Casos escritos a partir do GDD e dos riscos, com smoke e regressão antes de uma build sair.',
    },
    blocks: [
      {
        kind: 'list',
        title: { en: 'Smoke and regression checklist', pt: 'Checklist de smoke e regressão' },
        items: {
          en: [
            'Installing, opening and loading without errors',
            'Tutorial and main game loop, from start to finish',
            'Saved progress, coins, purchases and rewards',
            'Bugs fixed in that build and the areas around them',
          ],
          pt: [
            'Instalar, abrir e carregar sem erro',
            'Tutorial e ciclo principal, do início ao fim',
            'Progresso salvo, moedas, compras e recompensas',
            'Bugs corrigidos naquela build e as áreas ao redor deles',
          ],
        },
      },
      {
        kind: 'table',
        title: { en: 'Cases from a test plan for a Roblox game', pt: 'Casos do plano de testes de um jogo em Roblox' },
        head: { en: ['Case', 'How to test', 'Expected'], pt: ['Caso', 'Como testar', 'Esperado'] },
        rows: [
          {
            en: ['Saved progress', 'Earn levels and coins, leave the game and come back', 'Levels and coins are the same as before'],
            pt: ['Progresso salvo', 'Ganhar níveis e moedas, sair do jogo e voltar', 'Níveis e moedas iguais aos de antes'],
          },
          {
            en: ['Shop purchase', 'Buy an item and check the balance and the inventory', 'One item delivered and a single charge'],
            pt: ['Compra na loja', 'Comprar um item e conferir o saldo e o inventário', 'Um item entregue e uma única cobrança'],
          },
          {
            en: ['Shared server', 'Join with several players and compare the screens', 'Everyone sees the same state of the game'],
            pt: ['Mesmo servidor', 'Entrar com vários jogadores e comparar as telas', 'Todos veem o mesmo estado do jogo'],
          },
          {
            en: ['First session', 'Start as a new player and follow the tutorial', 'The tutorial ends without getting stuck'],
            pt: ['Primeira sessão', 'Começar como jogador novo e seguir o tutorial', 'O tutorial termina sem travar'],
          },
        ],
      },
    ],
  },
  {
    id: 'bug-reports',
    title: { en: 'Bug reports', pt: 'Bug reports' },
    summary: {
      en: 'Reports with the steps, evidence and context needed to reproduce the problem.',
      pt: 'Reports com passos, evidências e contexto para reproduzir o problema.',
    },
    tools: ['Jira', 'ClickUp'],
    blocks: [
      {
        kind: 'list',
        title: { en: 'What goes in every report', pt: 'O que entra em todo report' },
        items: {
          en: [
            'Steps to reproduce',
            'Expected and actual result',
            'Build and device tested',
            'Video, screenshot or log',
            'Severity and priority',
            'Retest after the fix',
          ],
          pt: [
            'Passos para reproduzir',
            'Resultado esperado e obtido',
            'Build e aparelho testados',
            'Vídeo, print ou log',
            'Severidade e prioridade',
            'Reteste depois da correção',
          ],
        },
      },
      {
        kind: 'sheet',
        title: { en: 'Real case: a crash on PC', pt: 'Caso real: crash no PC' },
        rows: [
          {
            label: { en: 'Problem', pt: 'Problema' },
            value: {
              en: ['The game froze or closed after a while. It did not happen in short tests.'],
              pt: ['O jogo travava ou fechava depois de um tempo. Em testes curtos, isso não acontecia.'],
            },
          },
          {
            label: { en: 'Steps', pt: 'Passos' },
            value: {
              en: ['Open the game with the engine console visible', 'Play a long session', 'Follow the memory use'],
              pt: ['Abrir o jogo com o console da engine visível', 'Jogar uma sessão longa', 'Acompanhar o uso de memória'],
            },
          },
          {
            label: { en: 'Expected', pt: 'Esperado' },
            value: { en: ['The game stays stable for the whole session.'], pt: ['O jogo continua estável durante toda a sessão.'] },
          },
          {
            label: { en: 'Actual', pt: 'Obtido' },
            value: {
              en: ['Memory use keeps going up until the game freezes or closes.'],
              pt: ['O uso de memória sobe até o jogo travar ou fechar.'],
            },
          },
          {
            label: { en: 'Evidence', pt: 'Evidências' },
            value: {
              en: ['Video, console output with the memory use, playing time, how often it happened, build version and PC specs.'],
              pt: ['Vídeo, registro do console com a memória, tempo de jogo, frequência, versão da build e configuração do PC.'],
            },
          },
          {
            label: { en: 'Outcome', pt: 'Desfecho' },
            value: {
              en: ['The report helped the developer find the cause. I retested the fix in the build and confirmed it.'],
              pt: ['O report ajudou o desenvolvedor a encontrar a causa. Retestei a correção na build e confirmei.'],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'multiplayer-economy',
    title: { en: 'Multiplayer and economy', pt: 'Multiplayer e economia' },
    summary: {
      en: 'Progress, purchases and matches tested with several players.',
      pt: 'Progresso, compras e partidas testados com vários jogadores.',
    },
    blocks: [
      {
        kind: 'table',
        title: { en: 'Bugs I have reported', pt: 'Bugs que já reportei' },
        head: { en: ['Bug', 'Check'], pt: ['Bug', 'Verificação'] },
        rows: [
          {
            en: ['Progress lost after leaving and coming back', 'I write down level, coins and items, rejoin and compare'],
            pt: ['Progresso perdido ao sair e voltar', 'Anoto nível, moedas e itens, entro de novo e comparo'],
          },
          {
            en: ['Purchase with the wrong item or charge', 'I check the balance and the inventory before and after buying'],
            pt: ['Compra com entrega ou cobrança errada', 'Confiro o saldo e o inventário antes e depois de comprar'],
          },
          {
            en: ['Players seeing different states of the match', 'I play with more than one account and compare the screens at the same moment'],
            pt: ['Jogadores vendo estados diferentes da partida', 'Jogo com mais de uma conta e comparo as telas no mesmo momento'],
          },
          {
            en: ['Reward that could be repeated without limit', 'I repeat the action quickly and many times to see if the gain stops where it should'],
            pt: ['Recompensa que dava para repetir sem limite', 'Repito a ação rápido e várias vezes para conferir se o ganho é interrompido no limite certo'],
          },
        ],
      },
    ],
  },
  {
    id: 'mobile-performance',
    title: { en: 'Mobile and performance', pt: 'Mobile e performance' },
    summary: {
      en: 'Tests on low-end, mid-range and high-end devices.',
      pt: 'Testes em aparelhos de entrada, intermediários e topo de linha.',
    },
    tools: ['adb/logcat', 'Firebase Crashlytics', 'Android Studio', 'TestFlight'],
    blocks: [
      {
        kind: 'table',
        title: { en: 'Problems I have reported', pt: 'Problemas que já reportei' },
        head: { en: ['Problem', 'Check'], pt: ['Problema', 'Verificação'] },
        rows: [
          {
            en: ['Crash on a low-end device', 'I play the same part of the game on a low-end and a high-end device, and get the log'],
            pt: ['Crash em aparelho de entrada', 'Jogo o mesmo trecho em um aparelho de entrada e em um topo de linha, e pego o log'],
          },
          {
            en: ['FPS drop', 'I repeat the screen or level and note when the drop starts and on which device'],
            pt: ['Queda de FPS', 'Repito a tela ou a fase e anoto quando a queda começa e em qual aparelho'],
          },
          {
            en: ['Button or text cut off', 'I go through the screens in different resolutions, with and without a notch'],
            pt: ['Botão ou texto cortado', 'Passo pelas telas em resoluções diferentes, com e sem notch'],
          },
          {
            en: ['Error when coming back from the background', 'I minimize the game, take a call and cut the connection in the middle of a match'],
            pt: ['Erro ao voltar do segundo plano', 'Minimizo o jogo, recebo uma ligação e corto a internet no meio da partida'],
          },
        ],
      },
    ],
  },
  {
    id: 'ai-in-qa',
    title: { en: 'AI in QA', pt: 'IA no QA' },
    summary: {
      en: 'Faster planning and more scenarios covered, with the results confirmed in the build.',
      pt: 'Planejamento mais rápido e mais cenários cobertos, com os resultados confirmados na build.',
    },
    tools: ['Claude', 'ChatGPT', 'Gemini'],
    blocks: [
      {
        kind: 'list',
        title: { en: 'Where I use AI', pt: 'Onde uso IA' },
        items: {
          en: [
            'Writing test cases and finding missing scenarios',
            'Organizing bug reports',
            'Summarizing logs and error messages',
            'Creating automated tests',
            'Listing risks and choosing what to retest',
            'Reviewing in-game text and localization',
          ],
          pt: [
            'Criar casos de teste e encontrar cenários que faltam',
            'Organizar reports de bug',
            'Resumir logs e mensagens de erro',
            'Criar testes automatizados',
            'Levantar riscos e escolher o que retestar',
            'Revisar textos do jogo e localização',
          ],
        },
      },
      {
        kind: 'sheet',
        title: { en: 'Real case: a test plan with AI', pt: 'Caso real: plano de testes com IA' },
        rows: [
          {
            label: { en: 'What I provide', pt: 'O que eu passo' },
            value: {
              en: ['The GDD, the task, screenshots or videos and my description of what has to be tested.'],
              pt: ['O GDD, a tarefa, prints ou vídeos e a minha descrição do que precisa ser testado.'],
            },
          },
          {
            label: { en: 'How I check', pt: 'Como confiro' },
            value: {
              en: ['Compare with the GDD', 'Confirm in the build', 'Adjust the text to the project', 'Run the tests that were created'],
              pt: ['Comparar com o GDD', 'Confirmar na build', 'Ajustar o texto ao projeto', 'Rodar os testes criados'],
            },
          },
          {
            label: { en: 'Outcome', pt: 'Desfecho' },
            value: {
              en: ['The plan was ready sooner, covered more scenarios and raised questions about the GDD.'],
              pt: ['O plano ficou pronto mais rápido, cobriu mais cenários e levantou dúvidas sobre o GDD.'],
            },
          },
        ],
      },
    ],
  },
];

/** Dev server and `npm run build:drafts` only; the constant removes the drafts from a normal build. */
export const practiceDrafts: { id: string; title: string; missing: string }[] = __SHOW_DRAFTS__
  ? [
      {
        id: 'pokemon-go-localization',
        title: 'Texto em português no Pokémon GO (jogo público)',
        missing: 'prints da tela, caminho até a tela, versão e aparelho, texto esperado',
      },
    ]
  : [];
