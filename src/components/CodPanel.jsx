import { formatINR } from '../lib/format'

export default function CodPanel({ payable }) {
  return <p>Pay {formatINR(payable)} in cash when your order arrives</p>
}
