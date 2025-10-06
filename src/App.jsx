import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {
  const [count, setCount] = useState(0)
  
  return React.createElement(
    React.Fragment,
    null,
    // Блок с логотипами
    React.createElement(
      'div',
      null,
      React.createElement(
        'a',
        { href: 'https://vite.dev', target: '_blank' },
        React.createElement('img', { src: viteLogo, className: 'logo', alt: 'Vite logo' })
      ),
      React.createElement(
        'a',
        { href: 'https://react.dev', target: '_blank' },
        React.createElement('img', { src: reactLogo, className: 'logo react', alt: 'React logo' })
      )
    ),
    // Заголовок
    React.createElement('h1', null, 'Vite + React'),
    // Кнопка с счётчиком
    React.createElement(
      'div',
      { className: 'card' },
      React.createElement(
        'button',
        { onClick: () => setCount(prev => prev + 1) },
        `count is ${count}`
      )
    ),

    // текущий год
    React.createElement(
      'div',
      { className: 'date' },
      new Date().getFullYear()
    )
  )
}

export default App