import { useMemo, useState } from 'react'
import { translit } from '../utils/translit'
import { TextAreaPair } from './TextAreaPair'

export function TransliteratorPage() {
  const [input, setInput] = useState('всем привет:) скоро защита курсового командного проекта)))')

  const output = useMemo(() => translit(input), [input])

  return (
    <div className="wrap">
      <h1 className="title">Transliteration of text</h1>
      <TextAreaPair input={input} output={output} onInputChange={setInput} />
    </div>
  )
}
