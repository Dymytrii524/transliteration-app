type Props = {
  input: string
  output: string
  onInputChange: (v: string) => void
}

export function TextAreaPair({ input, output, onInputChange }: Props) {
  return (
    <div className="pair">
      <label className="label">Вхідний текст</label>
      <textarea
        className="textarea"
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        placeholder="Введіть текст..."
        rows={3}
      />

      <label className="label">Транслітерований текст</label>
      <textarea className="textarea output" value={output} readOnly rows={6} />
    </div>
  )
}
