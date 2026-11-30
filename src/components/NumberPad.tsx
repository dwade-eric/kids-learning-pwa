import { Delete, RotateCcw } from 'lucide-react'

interface Props {
  disabled?: boolean
  onDigit: (digit: string) => void
  onBackspace: () => void
  onClear: () => void
  onSubmit: () => void
}

export default function NumberPad({ disabled, onDigit, onBackspace, onClear, onSubmit }: Props) {
  return (
    <div className="number-pad" aria-label="数字键盘">
      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
        <button key={digit} disabled={disabled} onClick={() => onDigit(digit)}>{digit}</button>
      ))}
      <button className="key-action" disabled={disabled} onClick={onClear} aria-label="清除">
        <RotateCcw size={27} />
      </button>
      <button disabled={disabled} onClick={() => onDigit('0')}>0</button>
      <button className="key-action" disabled={disabled} onClick={onBackspace} aria-label="退格">
        <Delete size={29} />
      </button>
      <button className="submit-key" disabled={disabled} onClick={onSubmit}>确认答案</button>
    </div>
  )
}
