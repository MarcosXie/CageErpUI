import { useState, type ReactNode } from 'react'
import FlowDiagram from './FlowDiagram'

const diagrams = {
  refund: `
flowchart TD
    A[Acione o botão vermelho] --> B[Atendente se identifica]
    B --> C[Escolha Estorno]
    C --> D{Há item aprovado na lista?}
    D -- Não --> E[Estorno não inicia]
    D -- Sim --> F[Acesso é liberado]
    F --> G[Retire o item a estornar]
    G --> H[Feche a janela conforme a instrução]
    H --> I[Leia novamente o item aprovado]
    I --> J[Coloque o item na balança]
    J --> K[Item é marcado para reprovação<br/>e registrado como estorno]
    K --> L{Estornar outro item?}
    L -- Sim --> F
    L -- Não --> M[Atendente confirma o encerramento]
    M --> N[Desative o botão vermelho]
`,
  cleaning: `
flowchart TD
    A{Contexto} -->|Caixa em operação| B[Acione botão vermelho<br/>e escolha Esvaziar]
    A -->|Caixa fechado| C[Acione botão vermelho<br/>e escolha Limpeza]
    B --> D[Atendente se identifica]
    C --> D
    D --> E[Acesso é liberado<br/>e novas leituras são bloqueadas]
    E --> F{Ação necessária}
    F -->|Esvaziar| G[Retire todos os produtos]
    F -->|Limpar| H[Higienize o compartimento]
    G --> I[Feche a janela]
    H --> I
    I --> J[Mesmo funcionário confirma a finalização]
    J --> K[Sistema encerra o acesso]
    K --> L[Desative o botão vermelho]
    L --> M[Caixa retorna ao estado adequado]
`,
  barcode: `
flowchart TD
    A[Leitor não captura o código] --> B[Acione o botão vermelho]
    B --> C[Atendente autorizado se identifica]
    C --> D[Escolha Falha de captura]
    D --> E[Digite o código numérico do produto]
    E --> F{Código informado é válido?}
    F -- Não --> G[Corrija o código ou cancele o procedimento]
    F -- Sim --> H[Item é registrado como pendente]
    H --> I[Mesmo atendente se identifica<br/>para finalizar o procedimento]
    I --> J[Desative o botão vermelho]
    J --> K[Prossiga com a validação do item<br/>e a compra normal]
`,
  assisted: `
flowchart TD
    A[Acione o botão vermelho] --> B[Atendente autorizado se identifica]
    B --> C[Escolha Checkout assistida]
    C --> D{Modalidade permitida}
    D -- Com balança --> E[Leia o código do produto]
    E --> F[Coloque o produto na balança]
    F --> G[Item é avaliado após a pesagem]
    D -- Sem balança --> H[Leia o código do produto]
    H --> I[Item é registrado com a exceção autorizada<br/>sem exigir a pesagem]
    G --> J{Há mais produtos<br/>com balança?}
    I --> N{Há mais produtos<br/>sem balança?}
    J -- Sim --> E
    N -- Sim --> H
    J -- Não --> K[Mesmo atendente se identifica<br/>para finalizar o procedimento]
    N -- Não --> K
    K --> L[Desative o botão vermelho]
    L --> M[Trate pendências e conclua a compra]
`,
  cashier: `
flowchart TD
    A[Tela inicial] --> B[Acione o botão vermelho]
    B --> C[Atendente se identifica]
    C --> D{Caixa está fechado?}
    D -- Sim --> E[Escolha Abrir Caixa]
    D -- Não --> F[Escolha Fechar Caixa]
    E --> G[Confirme a abertura]
    F --> H[Confirme o fechamento]
    G --> I[Estado do caixa é atualizado]
    H --> I
    I --> J[Desative o botão vermelho]
    J --> K{Resultado}
    K -->|Aberto| L[Compra pode ser iniciada]
    K -->|Fechado| M[Operação permanece bloqueada]
`,
}

function FlowCard({ title, children, source, note, initiallyOpen = false }: {
  title: string
  children: ReactNode
  source?: string
  note?: ReactNode
  initiallyOpen?: boolean
}) {
  const [open, setOpen] = useState(initiallyOpen)

  return (
    <details className="presentation-flow-card" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="presentation-flow-summary">
        <h3>{title}</h3>
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </summary>
      {open && (
        <>
          <div className="presentation-flow-copy">{children}</div>
          <p className="presentation-flow-hint">Role o diagrama para explorar todas as etapas.</p>
          <FlowDiagram source={source} title={title} />
          {note && <div className="presentation-flow-note">{note}</div>}
        </>
      )}
    </details>
  )
}

export default function CageFlowPage() {
  return (
    <section id="fluxos" className="presentation-flows presentation-container" aria-labelledby="flows-title">
      <div className="presentation-section-heading">
        <p className="presentation-eyebrow">Da leitura à retirada</p>
        <h1 id="flows-title">Conheça os <em>fluxos de uso.</em></h1>
        <p>Este guia apresenta, em linguagem operacional, os caminhos mais comuns para o cliente e para o atendente. As opções de procedimento disponíveis dependem das permissões cadastradas para cada funcionário.</p>
      </div>
      <nav className="presentation-flow-index" aria-label="Seções dos fluxos">
        <a href="#compra">Diagrama geral</a>
        <a href="#procedimentos">Procedimentos</a>
        <a href="#caixa">Abrir ou fechar caixa</a>
      </nav>

      <section id="compra" className="presentation-flow-section" aria-labelledby="compra-title">
        <p className="presentation-eyebrow">01 · VISÃO GERAL</p>
        <h2 id="compra-title">Diagrama geral</h2>
        <FlowCard title="Diagrama geral" initiallyOpen note={<p>O pagamento no aplicativo é simulado atualmente. As validações disponíveis dependem da configuração do caixa.</p>}>
          <p>Com o caixa aberto, o diagrama apresenta o <strong>UniCheck</strong>, para leitura individual, e o <strong>MultiCheck</strong>, para várias unidades do mesmo produto. Os dois seguem para as validações configuradas e, ao concluir a compra, para o pagamento e a retirada. Quando necessário, o atendente pode interromper a operação para executar um procedimento autorizado.</p>
        </FlowCard>
        <div className="presentation-flow-details">
          <section aria-labelledby="purchase-rejection-title">
            <h3 id="purchase-rejection-title">Quando um produto não é aprovado</h3>
            <p>O sistema indica a reprovação por peso, imagem ou falha no cadastro. Se o produto não for encontrado, coloque-o na esteira, caso ainda não esteja nela, para que seja encaminhado à área de rejeitos. Siga a instrução mostrada na tela e retire o produto pela área indicada. Se não souber como prosseguir, acione o atendente. Não tente concluir enquanto houver um item pendente de validação.</p>
          </section>
        </div>
      </section>

      <section id="procedimentos" className="presentation-flow-section" aria-labelledby="procedimentos-title">
        <p className="presentation-eyebrow">02 · OPERAÇÃO</p>
        <h2 id="procedimentos-title">Procedimentos disponíveis durante a operação</h2>
        <FlowCard title="Estorno de item" source={diagrams.refund} note={<p>O fluxo atual registra o procedimento físico de estorno. O processamento de pagamento do aplicativo ainda é simulado; não confunda este fluxo com uma confirmação de devolução financeira.</p>}>
          <p>O estorno exige ao menos um item aprovado na lista. O procedimento libera o acesso para retirar o produto e só permite a leitura novamente depois que a janela for fechada. O item estornado é identificado e encaminhado para reprovação; o atendente pode repetir para outro item ou encerrar o procedimento com a identificação solicitada na tela.</p>
        </FlowCard>
        <FlowCard title="Esvaziar ou limpar" source={diagrams.cleaning}>
          <p><strong>Esvaziar</strong> é usado durante a operação para retirar os produtos do compartimento. <strong>Limpeza</strong> é iniciada quando o caixa está fechado. Nos dois casos, a leitura de produtos fica bloqueada enquanto o acesso está liberado. Feche a janela e finalize com a identificação do mesmo funcionário que iniciou o procedimento.</p>
        </FlowCard>
        <FlowCard title="Falha de captura do código" source={diagrams.barcode}>
          <p>Quando o leitor não consegue capturar o código, o atendente pode selecionar <strong>Falha de captura</strong> e digitar o código manualmente. Depois que o item for registrado, o atendente finaliza o modo com a identificação solicitada; a compra continua pelo fluxo normal de validação e pagamento.</p>
        </FlowCard>
        <FlowCard title="Checkout assistida" source={diagrams.assisted} note={<p>Durante o procedimento, mantenha o botão vermelho acionado. Para trocar a modalidade, finalize o modo atual e selecione a outra opção.</p>}>
          <p>O atendente pode selecionar checkout assistida <strong>com balança</strong> ou <strong>sem balança</strong>, conforme a necessidade e a permissão do funcionário. No modo com balança, o item é pesado; no modo sem balança, o sistema usa a exceção autorizada para registrar o item sem essa leitura. Ao terminar, o atendente finaliza o modo e a compra segue para o fluxo normal de conclusão.</p>
        </FlowCard>
      </section>

      <section id="caixa" className="presentation-flow-section" aria-labelledby="caixa-title">
        <p className="presentation-eyebrow">03 · CAIXA</p>
        <h2 id="caixa-title">Abrir ou fechar o caixa</h2>
        <FlowCard title="Abrir ou fechar o caixa" source={diagrams.cashier}>
          <p>Na tela inicial, a opção disponível depende do estado atual: <strong>Abrir Caixa</strong> quando está fechado ou <strong>Fechar Caixa</strong> quando está aberto. A ação exige identificação e confirmação do atendente. Depois da confirmação, desative o botão vermelho para liberar o estado resultante.</p>
        </FlowCard>
      </section>

      <section className="presentation-flow-observations" aria-labelledby="observations-title">
        <h2 id="observations-title">Observações</h2>
        <ul>
          <li>As instruções da tela e de voz prevalecem quando pedirem uma ação específica.</li>
          <li>O botão <strong>Concluir Compra</strong> considera somente os itens aprovados. Aguarde as validações terminarem e trate os itens pendentes ou reprovados antes de sair.</li>
          <li>O pagamento exibido no aplicativo é simulado atualmente; a abertura e a retirada física seguem o fluxo do equipamento.</li>
          <li>As opções de atendente podem variar conforme as permissões do funcionário e conforme o caixa esteja aberto ou fechado.</li>
        </ul>
      </section>
    </section>
  )
}
