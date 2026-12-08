import mermaid from 'mermaid'

mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  securityLevel: 'strict',
  themeVariables: {
    fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
    primaryColor: '#fff0f1',
    primaryTextColor: '#2a1417',
    primaryBorderColor: '#d21f2c',
    lineColor: '#b01722',
    secondaryColor: '#ffe3e5',
    secondaryTextColor: '#2a1417',
    secondaryBorderColor: '#f3d3d6',
    tertiaryColor: '#ffffff',
    tertiaryTextColor: '#2a1417',
    tertiaryBorderColor: '#f1dcdd',
    noteBkgColor: '#fff7e6',
    noteTextColor: '#5b4145',
    noteBorderColor: '#f6e0b5',
    clusterBkg: '#fff7f7',
    clusterBorder: '#f3d3d6',
    edgeLabelBackground: '#ffffff',
    textColor: '#2a1417',
  },
})

export default mermaid
