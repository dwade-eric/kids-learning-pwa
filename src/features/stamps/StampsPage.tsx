import { useEffect, useMemo, useState } from 'react'
import { Award, Candy, ChevronLeft, X } from 'lucide-react'
import { exchangeStampForCandy, listClaimedStamps } from '../../services/stamps'
import type { StampRecord } from '../../types'
import { mediaAssetForStamp, mediaIdentityForStamp } from '../../assets/mediaAssets'

export default function StampsPage() {
  const [records, setRecords] = useState<StampRecord[]>([])
  const [selectedStampId, setSelectedStampId] = useState<number>()
  const [exchanging, setExchanging] = useState(false)
  const [message, setMessage] = useState('')
  useEffect(() => {
    void listClaimedStamps().then(setRecords)
  }, [])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedStampId(undefined)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const groups = useMemo(() => {
    const map = new Map<number, number>()
    records.forEach((record) => {
      const identity = mediaIdentityForStamp(record.stampId)
      map.set(identity, (map.get(identity) ?? 0) + 1)
    })
    return [...map.entries()].sort((left, right) => left[0] - right[0])
  }, [records])
  const selectedCount = selectedStampId
    ? groups.find(([stampId]) => stampId === selectedStampId)?.[1] ?? 0
    : 0

  const exchange = async () => {
    if (!selectedStampId || selectedCount < 2 || exchanging) return
    setExchanging(true)
    setMessage('')
    try {
      await exchangeStampForCandy(selectedStampId)
      const next = await listClaimedStamps()
      setRecords(next)
      setMessage('兑换成功，糖果 +50')
      if (!next.some((record) => record.stampId === selectedStampId)) {
        setSelectedStampId(undefined)
      }
    } catch {
      setMessage('印章数量不足，无法兑换')
    } finally {
      setExchanging(false)
    }
  }

  return (
    <div className="stamps-page">
      <header className="section-heading">
        <div>
          <span className="eyebrow">我的小收藏</span>
          <h2>印章收集册</h2>
        </div>
        <span className="star-count"><Award size={22} /> {records.length} 枚</span>
      </header>
      {groups.length === 0 ? (
        <div className="empty-state">完成数学满分或英语朗读，就能获得第一枚印章</div>
      ) : (
        <div className="stamp-grid">
          {groups.map(([stampId, count]) => (
            <button
              className="stamp-card"
              key={stampId}
              onClick={() => setSelectedStampId(stampId)}
              aria-label={`放大查看第 ${stampId} 号印章，共 ${count} 枚`}
            >
              <span className="stamp-avatar-frame">
                <img src={mediaAssetForStamp(stampId)} alt={`第 ${stampId} 号印章`} />
              </span>
              <strong>印章 × {count}</strong>
            </button>
          ))}
        </div>
      )}
      <div className="stamp-exchange-message" role="status">{message}</div>
      <a className="button secondary stamp-back" href="/#/"><ChevronLeft size={20} /> 回到首页</a>
      {selectedStampId && (
        <div
          className="stamp-preview-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`第 ${selectedStampId} 号印章大图`}
          onClick={() => setSelectedStampId(undefined)}
        >
          <div className="stamp-preview" onClick={(event) => event.stopPropagation()}>
            <button
              className="stamp-preview-close"
              onClick={() => setSelectedStampId(undefined)}
              aria-label="关闭印章大图"
            >
              <X size={28} />
            </button>
            <button className="stamp-preview-image" onClick={() => setSelectedStampId(undefined)}>
              <span className="stamp-avatar-frame preview-frame">
                <img src={mediaAssetForStamp(selectedStampId)} alt={`第 ${selectedStampId} 号印章大图`} />
              </span>
            </button>
            <strong>当前拥有 {selectedCount} 枚</strong>
            <button
              className="button primary stamp-exchange-button"
              disabled={selectedCount < 2 || exchanging}
              onClick={() => void exchange()}
            >
              <Candy size={20} />
              {selectedCount >= 2 ? '使用 2 枚兑换 50 糖果' : '需要 2 枚相同印章'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
