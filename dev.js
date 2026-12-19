import { createRoot } from 'react-dom/client'
import styled, { createGlobalStyle, css } from 'styled-components'
import { normalize } from 'styled-normalize'
import TemplateEditor, { defaultTheme } from './src/TemplateEditor'

const sizes = {
    size16: 1600,
    size14: 1400,
    size13: 1300,
    giant: 1170,
    desktop: 992,
    tablet: 768,
    phonelet: 500,
    phone: 376
}

const media = Object.keys(sizes).reduce((accumulator, label) => {
    const emSize = sizes[label] / 16
    accumulator[label] = (...args) => css`
      @media (min-width: ${emSize}em) {
        ${css(...args)}
      }
    `
    return accumulator
}, {})

const GlobalStyle = createGlobalStyle`
  ${normalize}
  html {
    box-sizing: border-box;
    text-size-adjust: 100%;
    text-rendering: optimizeLegibility;
    height: 100%;
    min-height: 100%;
    font-size: 14px;
  }
  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }
  body {
    height: 100%;
    min-height: 100%;
    margin: 0;
    font-family: sans-serif;
    background: rgb(238, 238, 238);
  }
`

const Container = styled.div`
  position: relative;
  margin: 0 auto;
  display: flex;
  flex-flow: column nowrap;
  align-items: center;
  min-height: 300px;
  padding: 0 15px;

  ${media.desktop`
      max-width: 992px;
  `}

  ${media.size13`
      max-width: 1170px;
  `}
`

function ExampleApp() {
    function syncEditor(data) {
        console.log('current structure:', data)
    }

    return (
        <Container>
            <GlobalStyle />
            <h4>Editor</h4>
            <TemplateEditor theme={defaultTheme} structure={null} onChange={syncEditor} />
        </Container>
    )
}

const root = createRoot(document.getElementById('root'))
root.render(<ExampleApp />)
