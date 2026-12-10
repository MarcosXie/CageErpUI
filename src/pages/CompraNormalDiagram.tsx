import { useEffect, useRef, useState } from 'react'

const diagram = `
flowchart TD
    subgraph inicio["1 · Início da compra"]
        A[Tela inicial: caixa aberto] --> B[Toque para iniciar]
        B --> C[Leia o código de barras]
        C --> D{Produto encontrado?}
    end
    subgraph validacao["2 · Validação do produto"]
        E[Coloque o produto na balança] --> F{Peso estável?}
        F -- Não --> E
        F -- Sim --> G{Peso aprovado ou validação de peso desativada?}
        G -- Sim --> H{Validação de imagem habilitada para este item?}
        H -- Sim --> I{Imagem aprovada?}
        I -- Sim --> J[Item aprovado]
        H -- Não --> J
    end
    D -- Sim --> E
    D -- Não --> X[Siga a orientação de rejeição ou chame um atendente]
    G -- Não --> X
    I -- Não --> X
    subgraph conclusao["3 · Pagamento e retirada"]
        J --> K{Há mais produtos?}
        K -- Não --> L[Trate os itens pendentes ou reprovados e toque em Concluir Compra]
        L --> M{Há item aprovado?}
        M -- Sim --> N[Pagamento processado]
        N --> O[Portinhola abre]
        O --> P[Retire os produtos e confirme a retirada]
        P --> Q[Siga a instrução para retornar a gaiola e fechar a janela]
        Q --> R[Compra concluída e tela inicial]
    end
    K -- Sim --> C
    M -- Não --> C
    classDef rejection fill:#49383a,stroke:#d69f98,color:#fff3ec
    classDef success fill:#285149,stroke:#9ed9cb,color:#f7f5ee
    class X rejection
    class J,R success
`

let diagramSequence = 0

export default function CompraNormalDiagram() {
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
        const result = await mermaid.render(`compra-normal-${diagramSequence++}`, diagram)
        if (active) setSvg(result.svg)
      } catch (renderError) {
        console.error('Não foi possível exibir o fluxo de compra.', renderError)
        if (active) setError(true)
      }
    }

    void render()
    return () => { active = false }
  }, [])

  if (error) {
    return <p className="presentation-flow-message" role="alert">Não foi possível carregar o diagrama. Atualize a página para tentar novamente.</p>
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
      aria-label="Diagrama da compra normal, dividido em início, validação do produto, pagamento e retirada. Role para visualizar."
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
