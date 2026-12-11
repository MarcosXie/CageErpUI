import { useEffect, useRef, useState } from 'react'

const diagram = `
flowchart TD
    A[Início: caixa aberto] --> B{Precisa de atendimento?}
    B -- Sim --> C[Acione o botão vermelho<br/>e identifique o atendente]
    C --> D{Procedimento autorizado}
    D --> D1[Estorno]
    D --> D2[Esvaziar]
    D --> D3[Falha de captura]
    D --> D4[Checkout assistida<br/>com balança]
    D --> D5[Checkout assistida<br/>sem balança]
    D1 --> E[Finalize o procedimento<br/>e siga as orientações da tela]
    D2 --> E
    D3 --> E
    D4 --> E
    D5 --> E
    E --> F{Qual modalidade?}
    B -- Não --> F
    F -- UniCheck --> G[Leia o código de barras]
    G --> H[Coloque o produto na esteira]
    F -- MultiCheck --> I[Leia o código de barras]
    I --> J[Informe a quantidade<br/>e confirme com Enter]
    J --> K[Coloque os produtos na esteira,<br/>aguarde peso estável e confirme com Enter]
    H --> L{Produto encontrado?}
    K --> L
    L -- Não --> NF[Coloque o produto na esteira,<br/>se ainda não estiver nela]
    NF --> NR[Esteira encaminha o produto<br/>para a área de rejeitos]
    NR --> X[Rejeito: mensagem e motivo<br/>siga a orientação ou chame o atendente]
    L -- Sim --> M{Peso estável?}
    M -- Não --> M
    M -- Sim --> N{Peso aprovado ou<br/>validação desativada?}
    N -- Não --> X
    N -- Sim --> O{Validação de imagem<br/>habilitada para o item?}
    O -- Sim --> P{Imagem aprovada?}
    P -- Não --> X
    P -- Sim --> Q[Item aprovado<br/>segue para a gaiola]
    O -- Não --> Q
    X --> R{Continuar a compra?}
    Q --> R
    R -- Sim --> B
    R -- Não --> S[Trate pendências e selecione<br/>Concluir Compra]
    S --> T{Há item aprovado?}
    T -- Não --> B
    T -- Sim --> U[Pagamento processado<br/>atualmente simulado]
    U --> V[Portinhola abre<br/>e acesso à gaiola é liberado]
    V --> W[Retire os produtos<br/>e confirme a retirada]
    W --> Y[Portinhola fecha]
    Y --> Z[Siga as instruções para retornar<br/>a gaiola e fechar a janela]
    Z --> AA[Compra concluída<br/>e retorno à tela inicial]
    classDef rejection fill:#49383a,stroke:#d69f98,color:#fff3ec
    classDef success fill:#285149,stroke:#9ed9cb,color:#f7f5ee
    class X rejection
    class Q,AA success
`

let diagramSequence = 0

export default function FlowDiagram({ source = diagram, title }: { source?: string; title: string }) {
  const diagramRef = useRef<HTMLDivElement>(null)
  const [svg, setSvg] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    const container = diagramRef.current
    const firstNode = container?.querySelector('.node')
    if (container && firstNode) {
      const containerRect = container.getBoundingClientRect()
      const nodeRect = firstNode.getBoundingClientRect()
      container.scrollLeft += nodeRect.left - containerRect.left - (container.clientWidth - nodeRect.width) / 2
    }
  }, [svg])

  useEffect(() => {
    let active = true
    const render = async () => {
      try {
        const { default: mermaid } = await import('mermaid')
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: {
            darkMode: true,
            background: '#1a202b',
            primaryColor: '#293f3e',
            primaryTextColor: '#f7f5ee',
            primaryBorderColor: '#82b8aa',
            lineColor: '#9ed9cb',
            textColor: '#f7f5ee',
            secondaryColor: '#34433f',
            tertiaryColor: '#202e31',
            clusterBkg: '#202d30',
            clusterBorder: '#49655c',
            edgeLabelBackground: '#1a202b',
            fontFamily: 'Manrope, Avenir Next, Segoe UI, sans-serif',
            fontSize: '16px',
          },
        })
        const result = await mermaid.render(`cage-flow-${diagramSequence++}`, source)
        if (active) setSvg(result.svg)
      } catch (renderError) {
        console.error(`Não foi possível exibir o diagrama "${title}".`, renderError)
        if (active) setError(true)
      }
    }

    void render()
    return () => { active = false }
  }, [source, title])

  if (error) {
    return <p className="presentation-flow-message" role="alert">Não foi possível carregar o diagrama. Feche e abra esta seção para tentar novamente.</p>
  }

  if (!svg) {
    return <p className="presentation-flow-message" role="status">Carregando diagrama...</p>
  }

  return (
    <div
      ref={diagramRef}
      className="presentation-flow-diagram"
      tabIndex={0}
      role="region"
      aria-label={`Diagrama: ${title}. Role para visualizar.`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
