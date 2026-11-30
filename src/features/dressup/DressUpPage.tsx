import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Gem, LockKeyhole, ShoppingBag, Sparkles, Tags } from 'lucide-react'
import type { AvatarAppearance, EquipmentItem, EquipmentSlot } from '../../types'
import { EQUIPMENT_CATALOG, SLOT_LABELS, equipmentById, equipmentResalePrice } from './catalog'
import { buyEquipment, equipItem, loadDressUpState, sellEquipment } from './service'
import PrincessScene from './PrincessScene'
import EquipmentThumbnail from './EquipmentThumbnail'

type Mode = 'closet' | 'shop'
type PendingTransaction = { action: 'buy' | 'sell'; item: EquipmentItem }

const SLOTS = Object.keys(SLOT_LABELS) as EquipmentSlot[]

export default function DressUpPage() {
  const [mode, setMode] = useState<Mode>('closet')
  const [slot, setSlot] = useState<EquipmentSlot>('dress')
  const [balance, setBalance] = useState(0)
  const [ownedIds, setOwnedIds] = useState<Set<string>>(new Set())
  const [appearance, setAppearance] = useState<AvatarAppearance>({
    id: 'primary',
    equipped: {},
    updatedAt: 0
  })
  const [message, setMessage] = useState('')
  const [busyId, setBusyId] = useState<string>()
  const [waveKey, setWaveKey] = useState(0)
  const [previewItem, setPreviewItem] = useState<EquipmentItem>()
  const [pendingTransaction, setPendingTransaction] = useState<PendingTransaction>()
  const previewTimer = useRef<number>()

  const refresh = async () => {
    const state = await loadDressUpState()
    setBalance(state.balance)
    setOwnedIds(new Set(state.purchases.map((item) => item.itemId)))
    setAppearance(state.appearance)
  }

  useEffect(() => {
    void refresh()
    return () => window.clearTimeout(previewTimer.current)
  }, [])

  const clearPreview = () => {
    window.clearTimeout(previewTimer.current)
    previewTimer.current = undefined
    setPreviewItem(undefined)
  }

  const preview = (item: EquipmentItem) => {
    window.clearTimeout(previewTimer.current)
    setPreviewItem(item)
    setWaveKey((current) => current + 1)
    setMessage(`正在预览${item.name}，5 秒后恢复`)
    previewTimer.current = window.setTimeout(() => {
      setPreviewItem(undefined)
      setMessage('')
      previewTimer.current = undefined
    }, 5_000)
  }

  const sceneAppearance = useMemo<AvatarAppearance>(() => (
    previewItem
      ? {
          ...appearance,
          equipped: { ...appearance.equipped, [previewItem.slot]: previewItem.id }
        }
      : appearance
  ), [appearance, previewItem])

  const items = useMemo(
    () => EQUIPMENT_CATALOG.filter((item) => item.slot === slot)
      .filter((item) => mode === 'shop' ? !ownedIds.has(item.id) : ownedIds.has(item.id)),
    [mode, ownedIds, slot]
  )

  const wear = async (item: EquipmentItem) => {
    setBusyId(item.id)
    setMessage('')
    try {
      const wasEquipped = appearance.equipped[item.slot] === item.id
      setAppearance(await equipItem(item.id))
      setWaveKey((current) => current + 1)
      setMessage(wasEquipped ? `已经脱下${item.name}` : `已经换上${item.name}`)
    } catch {
      setMessage('穿戴没有保存成功，请再试一次')
    } finally {
      setBusyId(undefined)
    }
  }

  const buy = async (item: EquipmentItem) => {
    setPendingTransaction(undefined)
    setBusyId(item.id)
    setMessage('')
    try {
      clearPreview()
      await buyEquipment(item.id)
      setAppearance(await equipItem(item.id))
      setWaveKey((current) => current + 1)
      await refresh()
      setMessage(`购买成功，已经换上${item.name}`)
    } catch (error) {
      setMessage(error instanceof Error && error.message === 'INSUFFICIENT_CANDY'
        ? '糖果还不够，完成挑战再来看看吧'
        : '购买没有完成，请再试一次')
    } finally {
      setBusyId(undefined)
    }
  }

  const sell = async (item: EquipmentItem) => {
    setPendingTransaction(undefined)
    setBusyId(item.id)
    setMessage('')
    try {
      clearPreview()
      const result = await sellEquipment(item.id)
      setAppearance(result.appearance)
      setWaveKey((current) => current + 1)
      await refresh()
      setMessage(`已卖出${item.name}，获得 ${result.refund} 颗糖果`)
    } catch {
      setMessage('卖出没有完成，请再试一次')
    } finally {
      setBusyId(undefined)
    }
  }

  return (
    <div className="dressup-page">
      <header className="dressup-heading">
        <div><span className="eyebrow">闪亮衣橱</span><h2>公主变装屋</h2></div>
        <div className="candy-balance"><Gem size={22} fill="currentColor" /><strong>{balance}</strong><span>糖果</span></div>
      </header>

      <div className="dressup-layout">
        <PrincessScene appearance={sceneAppearance} waveKey={waveKey} />
        <section className="wardrobe-panel">
          <div className="wardrobe-modes" role="tablist">
            <button className={mode === 'closet' ? 'active' : ''} onClick={() => { clearPreview(); setMode('closet') }}>
              <Sparkles size={20} /> 我的衣橱
            </button>
            <button className={mode === 'shop' ? 'active' : ''} onClick={() => { clearPreview(); setMode('shop') }}>
              <ShoppingBag size={20} /> 糖果商城
            </button>
          </div>
          <div className="equipment-slots" aria-label="装备分类">
            {SLOTS.map((entry) => (
              <button key={entry} className={slot === entry ? 'active' : ''} onClick={() => { clearPreview(); setSlot(entry) }}>
                {SLOT_LABELS[entry]}
              </button>
            ))}
          </div>

          {items.length === 0 ? (
            <div className="wardrobe-empty">
              <LockKeyhole size={32} />
              {mode === 'closet' ? '这类装备还没有收藏，去商城看看吧' : '这一类商品都已经拥有啦'}
            </div>
          ) : (
            <div className="equipment-grid">
              {items.map((item) => {
                const equipped = appearance.equipped[item.slot] === item.id
                const previewing = previewItem?.id === item.id
                return (
                  <article
                    key={item.id}
                    className={`equipment-card rarity-${item.rarity ?? 'classic'} ${equipped ? 'equipped' : ''} ${previewing ? 'previewing' : ''}`}
                  >
                    <button
                      className="equipment-card-preview"
                      disabled={busyId === item.id}
                      onClick={() => void (mode === 'shop' ? preview(item) : wear(item))}
                    >
                      <span className={`equipment-preview slot-${item.slot}`} aria-hidden="true">
                        <EquipmentThumbnail item={item} />
                      </span>
                      <span><strong>{item.name}</strong><small>
                        {mode === 'shop'
                          ? previewing ? '预览中，5 秒后恢复' : '点击预览穿着效果'
                          : equipped ? '正在穿戴' : '点击穿戴'}
                      </small></span>
                    </button>
                    {mode === 'shop' ? (
                      <button
                        className="equipment-buy-button"
                        disabled={busyId === item.id}
                        onClick={() => setPendingTransaction({ action: 'buy', item })}
                      >
                        <Gem size={15} fill="currentColor" />
                        <strong>{item.price}</strong>
                        <span>购买</span>
                      </button>
                    ) : (
                      <button
                        className="equipment-sell-button"
                        disabled={busyId === item.id}
                        onClick={() => setPendingTransaction({ action: 'sell', item })}
                      >
                        <Tags size={16} />
                        <strong>{equipmentResalePrice(item.price)}</strong>
                        <span>卖出</span>
                      </button>
                    )}
                  </article>
                )
              })}
            </div>
          )}
          <div className="wardrobe-message" role="status">{message}</div>
        </section>
      </div>
      {pendingTransaction && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="dressup-transaction-title">
          <div className="modal">
            {pendingTransaction.action === 'buy' ? <ShoppingBag size={34} /> : <Tags size={34} />}
            <h2 id="dressup-transaction-title">
              {pendingTransaction.action === 'buy' ? '确认购买装备？' : '确认卖出装备？'}
            </h2>
            <p>
              {pendingTransaction.action === 'buy'
                ? `购买${pendingTransaction.item.name}将花费 ${pendingTransaction.item.price} 颗糖果。`
                : `卖出${pendingTransaction.item.name}将获得 ${equipmentResalePrice(pendingTransaction.item.price)} 颗糖果，装备会从衣橱移除。`}
            </p>
            <div className="modal-actions">
              <button className="button secondary" onClick={() => setPendingTransaction(undefined)}>取消</button>
              <button
                className={pendingTransaction.action === 'buy' ? 'button primary' : 'button danger'}
                onClick={() => void (pendingTransaction.action === 'buy'
                  ? buy(pendingTransaction.item)
                  : sell(pendingTransaction.item))}
              >
                {pendingTransaction.action === 'buy' ? '确认购买' : '确认卖出'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
