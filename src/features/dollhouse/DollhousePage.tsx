import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRightLeft,
  Award,
  Bath,
  Box,
  Candy,
  DoorOpen,
  Eye,
  EyeOff,
  Gem,
  Gift,
  Home,
  Layers,
  Lock,
  Moon,
  Play,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  Sunset,
  Tags,
  Ticket,
  Trash2,
  Trees,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react'
import type {
  AvatarAppearance,
  DollhouseGachaMode,
  DollhouseInventoryRow,
  DollhousePlacement,
  DollhouseState,
  DollhouseWeatherMode
} from '../../types'
import { loadDressUpState } from '../dressup/service'
import {
  DIAMOND_CANDY_RATE,
  DOLLHOUSE_FAMILIES,
  DOLLHOUSE_LEVELS,
  GACHA_CONFIG,
  GROUP_LABELS,
  MOUNT_LABELS,
  STORAGE_EXPANSION_COSTS,
  STORAGE_EXPANSION_STEP,
  TIER_META,
  dollhouseItemById,
  dollhouseResalePrice,
  levelForCozyScore,
  nextLevelFor,
  slotUnlockPrice,
  type DollhouseGroup,
  type DollhouseItem
} from './catalog'
import DollhouseItemGraphic from './DollhouseItemGraphic'
import DollhouseScene from './DollhouseScene'
import GachaModal from './GachaModal'
import PlaygroundPlayView from './PlaygroundPlayView'
import type { GachaRollOutcome } from './gachaEngine'
import {
  DOLLHOUSE_SCENES,
  getSceneMeta,
  getSceneSlots,
  type DollhouseSceneId,
  type MountType,
  type SceneSlot
} from './scenes'
import {
  PLAYGROUND_PLAY_COST,
  PLAYGROUND_PLAY_DURATION_SECONDS,
  buyDollhouseItem,
  createInitialDollhouseState,
  drawDollhouseGacha,
  exchangeCandyForDiamonds,
  expandStorageBox,
  getVariantStatus,
  isPlayablePlayground,
  loadDollhouseState,
  placeFreeDollhouseItem,
  playPlaygroundFacility,
  removeDollhousePlacement,
  sellDollhouseItem,
  setDollhouseWeather,
  unlockPlacementSlot,
  updateDollhousePlacementTransform
} from './service'

type DrawerTab = 'storage' | 'shop' | 'gacha' | 'level'

type ConfirmAction =
  | { kind: 'buy'; item: DollhouseItem }
  | { kind: 'sell'; item: DollhouseItem }
  | { kind: 'unlock-slot'; slot: SceneSlot; useTicket: boolean; cost: number }
  | { kind: 'expand-storage'; cost: number; nextCapacity: number }
  | { kind: 'gacha'; mode: DollhouseGachaMode; cost: number }
  | { kind: 'play-playground'; item: DollhouseItem }

const GROUPS: DollhouseGroup[] = ['furniture', 'decor', 'plants', 'garden-facility']

function SceneIcon({ id }: { id: DollhouseSceneId }) {
  if (id === 'exterior') return <Home size={17} />
  if (id === 'indoor-1f') return <DoorOpen size={17} />
  if (id === 'indoor-2f') return <Layers size={17} />
  if (id === 'bathroom') return <Bath size={17} />
  if (id === 'balcony') return <Sun size={17} />
  return <Trees size={17} />
}

export default function DollhousePage() {
  const [sceneId, setSceneId] = useState<DollhouseSceneId>('exterior')
  const [state, setState] = useState<DollhouseState>(() => createInitialDollhouseState())
  const [inventory, setInventory] = useState<DollhouseInventoryRow[]>([])
  const [placements, setPlacements] = useState<DollhousePlacement[]>([])
  const [balance, setBalance] = useState(0)
  const [storageUsed, setStorageUsed] = useState(0)
  const [todayPaidGachaCount, setTodayPaidGachaCount] = useState(0)
  const [dailyGachaLimit, setDailyGachaLimit] = useState<number>(GACHA_CONFIG.defaultDailyPaidLimit)

  const [showSlots, setShowSlots] = useState(false)
  const [drawerTab, setDrawerTab] = useState<DrawerTab | null>(null)
  const [shopGroup, setShopGroup] = useState<DollhouseGroup>('furniture')
  const [shopQuery, setShopQuery] = useState('')
  const [mountFilter, setMountFilter] = useState<MountType | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<SceneSlot>()
  const [selectedPlacementId, setSelectedPlacementId] = useState<string>()
  const [previewItem, setPreviewItem] = useState<DollhouseItem>()
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>()
  const [exchangeOpen, setExchangeOpen] = useState(false)
  const [exchangeAmount, setExchangeAmount] = useState('2')
  const [gachaResults, setGachaResults] = useState<GachaRollOutcome[]>()
  const [activePlayItem, setActivePlayItem] = useState<DollhouseItem>()
  const [avatarAppearance, setAvatarAppearance] = useState<AvatarAppearance>({
    id: 'primary',
    equipped: {},
    updatedAt: 0
  })
  const [toast, setToast] = useState('')
  const [busy, setBusy] = useState(false)

  const previewTimer = useRef<number>()
  const toastTimer = useRef<number>()

  const notify = useCallback((msg: string) => {
    window.clearTimeout(toastTimer.current)
    setToast(msg)
    toastTimer.current = window.setTimeout(() => setToast(''), 4_000)
  }, [])

  const refresh = useCallback(async () => {
    const [data, dressup] = await Promise.all([
      loadDollhouseState(),
      loadDressUpState()
    ])
    setState(data.state)
    setInventory(data.inventory)
    setPlacements(data.placements)
    setBalance(data.balance)
    setStorageUsed(data.storageUsed)
    setTodayPaidGachaCount(data.todayPaidGachaCount)
    setDailyGachaLimit(data.dailyGachaLimit)
    setAvatarAppearance(dressup.appearance)
  }, [])

  useEffect(() => {
    void refresh()
    return () => {
      window.clearTimeout(previewTimer.current)
      window.clearTimeout(toastTimer.current)
    }
  }, [refresh])

  const unlockedSlotSet = useMemo(() => new Set(state.unlockedSlotIds), [state.unlockedSlotIds])
  const inventoryMap = useMemo(() => new Map(inventory.map((row) => [row.itemId, row])), [inventory])
  const placementBySlot = useMemo(() => new Map(placements.map((p) => [p.slotId, p])), [placements])

  const meta = getSceneMeta(sceneId)
  const sceneSlots = getSceneSlots(sceneId)
  const unlockedCount = sceneSlots.filter((s) => unlockedSlotSet.has(s.id)).length
  const lockedCount = sceneSlots.length - unlockedCount
  const levelConfig = levelForCozyScore(state.cozyScore)
  const nextLevel = nextLevelFor(levelConfig.level)
  const nextStorageCost = STORAGE_EXPANSION_COSTS[state.storageExpandTier]

  const navigateTo = (target: DollhouseSceneId) => {
    window.clearTimeout(previewTimer.current)
    setPreviewItem(undefined)
    setSceneId(target)
    setSelectedSlot(undefined)
    setSelectedPlacementId(undefined)
    setMountFilter(null)
  }

  const startPreview = (item: DollhouseItem) => {
    if (!item.released) {
      notify('该品类正在精绘升级中，暂未开放预览与购买')
      return
    }
    window.clearTimeout(previewTimer.current)
    setPreviewItem(item)
    notify(`正在当前场景预览「${item.name}」，5 秒后恢复`)
    previewTimer.current = window.setTimeout(() => {
      setPreviewItem(undefined)
    }, 5_000)
  }

  const handleSelectSlot = (slot: SceneSlot) => {
    setSelectedSlot(slot)
    if (!unlockedSlotSet.has(slot.id)) {
      const hasTicket = state.slotUnlockTickets > 0
      setConfirmAction({
        kind: 'unlock-slot',
        slot,
        useTicket: hasTicket,
        cost: hasTicket ? 0 : slotUnlockPrice(state.paidSlotUnlockCount)
      })
      return
    }
    setMountFilter(slot.mountType)
    setDrawerTab('storage')
  }

  const runAction = async (fn: () => Promise<void>) => {
    if (busy) return
    setBusy(true)
    try {
      await fn()
      await refresh()
    } catch (error) {
      const code = error instanceof Error ? error.message : ''
      if (code === 'INSUFFICIENT_CANDY') notify('糖果还不够，去完成学习挑战吧！')
      else if (code === 'INSUFFICIENT_DIAMONDS') {
        notify(`钻石不够啦，先用糖果兑换钻石吧（1 钻石 = ${DIAMOND_CANDY_RATE} 糖果）`)
        setExchangeOpen(true)
      }
      else if (code === 'PREREQUISITE_NOT_OWNED') notify('需要先买低一级款式，才能解锁这一款哦')
      else if (code === 'STORAGE_FULL') notify('储物箱满啦！请先摆出家具、回收旧款或扩充储物格')
      else if (code === 'DAILY_GACHA_LIMIT_REACHED') notify('今天的钻石扭蛋次数用完啦，明天再来（免费券仍可用）')
      else if (code === 'STACK_LIMIT_REACHED') notify('这款已经收集满 6 件啦')
      else if (code === 'ALREADY_OWNED') notify('已经拥有这款物品啦')
      else if (code === 'NO_UNPLACED_COPY') notify('这款都摆在场景里啦，没有闲置库存')
      else notify('操作没有完成，请再试一次')
    } finally {
      setBusy(false)
    }
  }

  const executeConfirm = () => {
    const action = confirmAction
    if (!action) return
    setConfirmAction(undefined)

    if (action.kind === 'buy') {
      void runAction(async () => {
        const res = await buyDollhouseItem(action.item.id)
        notify(res.leveledUp
          ? `购买成功！玩具屋升级到 Lv.${res.state.level} 啦！`
          : `购买成功！「${action.item.name}」已放入储物箱`)
      })
    } else if (action.kind === 'sell') {
      void runAction(async () => {
        const res = await sellDollhouseItem(action.item.id)
        notify(`已回收「${action.item.name}」，返还 ${res.refund} 颗钻石`)
      })
    } else if (action.kind === 'unlock-slot') {
      void runAction(async () => {
        await unlockPlacementSlot(action.slot.id, action.useTicket)
        notify(`已解锁「${action.slot.label}」，快去布置吧！`)
      })
    } else if (action.kind === 'expand-storage') {
      void runAction(async () => {
        const res = await expandStorageBox()
        notify(`储物箱已扩充至 ${res.newCapacity} 格！`)
      })
    } else if (action.kind === 'gacha') {
      void runAction(async () => {
        const res = await drawDollhouseGacha(action.mode)
        setGachaResults(res.results)
        if (res.leveledUp) notify(`太幸运了！玩具屋升级到 Lv.${res.state.level}！`)
      })
    } else if (action.kind === 'play-playground') {
      void runAction(async () => {
        await playPlaygroundFacility(action.item.id)
        setDrawerTab(null)
        setSelectedPlacementId(undefined)
        setActivePlayItem(action.item)
      })
    }
  }

  const handleExchangeDiamonds = () => {
    const count = Number(exchangeAmount)
    if (!Number.isSafeInteger(count) || count <= 0) {
      notify('请输入大于 0 的整数钻石数量')
      return
    }
    setExchangeOpen(false)
    void runAction(async () => {
      const res = await exchangeCandyForDiamonds(count)
      notify(`兑换成功！消耗 ${res.candyCost} 糖果，获得 ${count} 颗钻石`)
    })
  }

  const handleQuickPlace = (item: DollhouseItem) => {
    const defaultX = selectedSlot?.x ?? 500
    const defaultY = selectedSlot?.y ?? (item.mountType === 'ceil' ? 165 : sceneId === 'garden' ? 490 : 480)
    void runAction(async () => {
      const res = await placeFreeDollhouseItem(sceneId, item.id, defaultX, defaultY, 1)
      setSelectedPlacementId(res.placement.slotId)
      setDrawerTab(null)
      notify(`已放入「${meta.title}」，按住可拖动位置，下方可放大缩小`)
    })
  }

  const handleMovePlacement = (slotId: string, x: number, y: number) => {
    setPlacements((prev) => prev.map((p) => (p.slotId === slotId ? { ...p, x, y } : p)))
    void updateDollhousePlacementTransform(slotId, { x, y })
  }

  const handleScalePlacement = (slotId: string, nextScale: number) => {
    const clamped = Math.round(Math.min(2.2, Math.max(0.5, nextScale)) * 100) / 100
    setPlacements((prev) => prev.map((p) => (p.slotId === slotId ? { ...p, scale: clamped } : p)))
    void updateDollhousePlacementTransform(slotId, { scale: clamped })
  }

  const handleRemovePlacement = (slotId: string) => {
    void runAction(async () => {
      await removeDollhousePlacement(slotId)
      setSelectedPlacementId(undefined)
      notify('已收回储物箱')
    })
  }

  const handleRemoveFromSlot = (slot: SceneSlot) => {
    void runAction(async () => {
      await removeDollhousePlacement(slot.id)
      notify(`已将「${slot.label}」的物品收回储物箱`)
    })
  }

  const handleWeatherChange = (weather: DollhouseWeatherMode) => {
    void runAction(async () => {
      await setDollhouseWeather(weather)
      notify(weather === 'sunny' ? '已切换到晴天模式' : weather === 'sunset' ? '已切换到晚霞模式' : '已切换到星空模式')
    })
  }

  // Filtered shop families (released families pinned to top!)
  const filteredFamilies = useMemo(() => {
    const q = shopQuery.trim().toLowerCase()
    return DOLLHOUSE_FAMILIES.filter((family) => {
      if (mountFilter && family.mountType !== mountFilter) return false
      if (!mountFilter && family.group !== shopGroup) return false
      if (!q) return true
      if (family.name.toLowerCase().includes(q)) return true
      return family.variantIds.some((id) => dollhouseItemById(id)?.name.toLowerCase().includes(q))
    }).sort((a, b) => Number(b.released) - Number(a.released))
  }, [mountFilter, shopGroup, shopQuery])

  // Owned storage items
  const ownedItems = useMemo(() => {
    return inventory
      .filter((row) => row.ownedCount > 0)
      .map((row) => ({ row, item: dollhouseItemById(row.itemId) }))
      .filter((entry): entry is { row: DollhouseInventoryRow; item: DollhouseItem } => Boolean(entry.item))
      .filter(({ item }) => !mountFilter || item.mountType === mountFilter)
      .sort((a, b) => b.item.tier - a.item.tier || a.item.name.localeCompare(b.item.name, 'zh-CN'))
  }, [inventory, mountFilter])

  const selectedPlacementItem = selectedSlot
    ? dollhouseItemById(placementBySlot.get(selectedSlot.id)?.itemId ?? '')
    : undefined

  const selectedPlacement = useMemo(
    () => placements.find((p) => p.slotId === selectedPlacementId && p.sceneId === sceneId),
    [placements, selectedPlacementId, sceneId]
  )
  const selectedPlacedItem = selectedPlacement ? dollhouseItemById(selectedPlacement.itemId) : undefined

  return (
    <div className="dollhouse-page">
      <DollhouseScene
        sceneId={sceneId}
        weatherMode={state.weatherMode}
        unlockedSlotIds={unlockedSlotSet}
        placements={placements}
        previewItem={previewItem}
        showSlots={showSlots}
        selectedSlotId={selectedSlot?.id}
        selectedPlacementId={selectedPlacementId}
        onNavigate={navigateTo}
        onSelectSlot={handleSelectSlot}
        onSelectPlacement={(placement) => {
          setSelectedPlacementId(placement.slotId)
          setDrawerTab(null)
        }}
        onMovePlacement={handleMovePlacement}
      />

      {/* Top Floating HUD */}
      <header className="dollhouse-hud-top">
        <div className="dollhouse-hud-left">
          <a className="dollhouse-back-pill" href="/#/" aria-label="返回首页">
            <ArrowLeft size={20} />
            <span>首页</span>
          </a>
          <div className="dollhouse-scene-tabs" role="tablist" aria-label="切换玩具屋场景">
            {DOLLHOUSE_SCENES.map((scene) => (
              <button
                key={scene.id}
                role="tab"
                aria-selected={sceneId === scene.id}
                className={sceneId === scene.id ? 'active' : ''}
                onClick={() => navigateTo(scene.id)}
              >
                <SceneIcon id={scene.id} />
                <span>{scene.shortLabel}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="dollhouse-hud-right">
          <button
            className={`dollhouse-slot-toggle ${showSlots ? 'active' : ''}`}
            aria-pressed={showSlots}
            onClick={() => {
              setShowSlots((current) => !current)
              setSelectedSlot(undefined)
            }}
          >
            {showSlots ? <EyeOff size={18} /> : <Eye size={18} />}
            <span>{showSlots ? '完成布置' : '布置空位'}</span>
          </button>
          <button
            className="dollhouse-level-pill"
            onClick={() => setDrawerTab((cur) => (cur === 'level' ? null : 'level'))}
            title="查看玩具屋等级"
          >
            <Award size={17} />
            <span>Lv.{state.level}</span>
          </button>
          <button
            className="dollhouse-diamond-pill"
            onClick={() => setExchangeOpen(true)}
            title={`点击用糖果兑换钻石（1 钻石 = ${DIAMOND_CANDY_RATE} 糖果）`}
            aria-label={`当前钻石 ${state.diamonds ?? 0}，点击兑换`}
          >
            <Gem size={17} fill="currentColor" />
            <strong>{state.diamonds ?? 0}</strong>
            <span className="diamond-exchange-tag">+兑换</span>
          </button>
          <div className="dollhouse-candy-pill" aria-label={`当前糖果 ${balance}`}>
            <Candy size={18} />
            <strong>{balance}</strong>
          </div>
        </div>
      </header>

      {/* Toast Message */}
      {toast && (
        <div className="dollhouse-toast" role="status">
          {toast}
        </div>
      )}

      {/* Selected Placed Item Transform Bar (Scale, Play & Remove) */}
      {selectedPlacement && selectedPlacedItem && !drawerTab && (
        <div className="dollhouse-transform-bar" role="region" aria-label="调整选中物品大小和位置">
          <strong>{selectedPlacedItem.name}</strong>
          {isPlayablePlayground(selectedPlacedItem) && (
            <button
              className="transform-btn play-btn"
              disabled={busy}
              onClick={() => setConfirmAction({ kind: 'play-playground', item: selectedPlacedItem })}
            >
              <Play size={15} fill="currentColor" /> 玩耍 ({PLAYGROUND_PLAY_COST}糖果)
            </button>
          )}
          <button
            className="transform-btn"
            aria-label="缩小"
            onClick={() => handleScalePlacement(selectedPlacement.slotId, (selectedPlacement.scale ?? 1) - 0.15)}
          >
            <ZoomOut size={16} /> 缩小
          </button>
          <input
            type="range"
            min={0.5}
            max={2.2}
            step={0.05}
            value={selectedPlacement.scale ?? 1}
            aria-label="缩放比例"
            onChange={(event) => handleScalePlacement(selectedPlacement.slotId, Number(event.target.value))}
          />
          <button
            className="transform-btn"
            aria-label="放大"
            onClick={() => handleScalePlacement(selectedPlacement.slotId, (selectedPlacement.scale ?? 1) + 0.15)}
          >
            <ZoomIn size={16} /> 放大
          </button>
          <button
            className="transform-btn danger"
            onClick={() => handleRemovePlacement(selectedPlacement.slotId)}
          >
            收回
          </button>
          <button
            className="transform-btn primary"
            onClick={() => setSelectedPlacementId(undefined)}
          >
            完成
          </button>
        </div>
      )}

      {/* Bottom Floating Action Dock */}
      <footer className="dollhouse-hud-bottom">
        <div className="dollhouse-dock">
          <button
            className={drawerTab === 'storage' ? 'active' : ''}
            onClick={() => {
              setMountFilter(null)
              setDrawerTab((cur) => (cur === 'storage' ? null : 'storage'))
            }}
          >
            <Box size={18} />
            <span>储物箱 {storageUsed}/{state.storageCapacity}</span>
          </button>
          <button
            className={drawerTab === 'shop' ? 'active' : ''}
            onClick={() => {
              setMountFilter(null)
              setDrawerTab((cur) => (cur === 'shop' ? null : 'shop'))
            }}
          >
            <ShoppingBag size={18} />
            <span>家具花园商城</span>
          </button>
          <button
            className={drawerTab === 'gacha' ? 'active' : ''}
            onClick={() => setDrawerTab((cur) => (cur === 'gacha' ? null : 'gacha'))}
          >
            <Gift size={18} />
            <span>惊喜扭蛋{state.freeGachaTickets > 0 ? ` (${state.freeGachaTickets}券)` : ''}</span>
          </button>
          <button
            className={drawerTab === 'level' ? 'active' : ''}
            onClick={() => setDrawerTab((cur) => (cur === 'level' ? null : 'level'))}
          >
            <Sparkles size={18} />
            <span>成长 · {meta.shortLabel} ({unlockedCount}/{unlockedCount + lockedCount})</span>
          </button>
        </div>
      </footer>

      {/* Slide-over Game Drawer */}
      {drawerTab && (
        <aside className="dollhouse-drawer" aria-label="玩具屋功能抽屉">
          <div className="dollhouse-drawer-head">
            <h3>
              {drawerTab === 'storage'
                ? '玩具屋储物箱'
                : drawerTab === 'shop'
                  ? '家具与花园商城（逐级解锁）'
                  : drawerTab === 'gacha'
                    ? '惊喜扭蛋机'
                    : `成长等级 · Lv.${state.level} ${levelConfig.title}`}
            </h3>
            <button
              className="dollhouse-drawer-close"
              aria-label="关闭抽屉"
              onClick={() => {
                setDrawerTab(null)
                setSelectedSlot(undefined)
                setMountFilter(null)
              }}
            >
              <X size={20} />
            </button>
          </div>

          {drawerTab === 'storage' && (
            <div className="dollhouse-drawer-body">
              <div className="dollhouse-storage-bar">
                <div>
                  <strong>储物容量：{storageUsed} / {state.storageCapacity} 格</strong>
                  <small>已摆放在场景中的家具与外观皮肤不占格子</small>
                </div>
                {nextStorageCost !== undefined ? (
                  <button
                    className="button compact primary"
                    disabled={busy}
                    onClick={() => setConfirmAction({
                      kind: 'expand-storage',
                      cost: nextStorageCost,
                      nextCapacity: state.storageCapacity + STORAGE_EXPANSION_STEP
                    })}
                  >
                    扩充 +{STORAGE_EXPANSION_STEP} 格 ({nextStorageCost}💎)
                  </button>
                ) : (
                  <span className="dollhouse-max-badge">已扩至最大容量</span>
                )}
              </div>

              {selectedSlot && (
                <div className="dollhouse-selected-slot-card">
                  <div>
                    <strong>当前选中槽位：{selectedSlot.label}</strong>
                    <small>
                      {selectedPlacementItem
                        ? `正在摆放：${selectedPlacementItem.name}`
                        : `可摆放「${MOUNT_LABELS[selectedSlot.mountType]}」类物品`}
                    </small>
                  </div>
                  <div className="dollhouse-slot-actions">
                    {selectedPlacementItem && (
                      <button
                        className="button compact secondary"
                        disabled={busy}
                        onClick={() => handleRemoveFromSlot(selectedSlot)}
                      >
                        收回储物箱
                      </button>
                    )}
                    <button
                      className="button compact primary"
                      onClick={() => {
                        setMountFilter(selectedSlot.mountType)
                        setDrawerTab('shop')
                      }}
                    >
                      去商城买这类
                    </button>
                  </div>
                </div>
              )}

              {mountFilter && (
                <div className="dollhouse-filter-chip">
                  <span>仅显示「{MOUNT_LABELS[mountFilter]}」</span>
                  <button onClick={() => { setMountFilter(null); setSelectedSlot(undefined) }}>显示全部</button>
                </div>
              )}

              {ownedItems.length === 0 ? (
                <div className="dollhouse-empty-box">
                  <p>储物箱里还没有符合条件的物品</p>
                  <button className="button primary" onClick={() => setDrawerTab('shop')}>
                    去家具花园商城逛逛
                  </button>
                </div>
              ) : (
                <div className="dollhouse-storage-grid">
                  {ownedItems.map(({ row, item }) => {
                    const freeCount = item.isSkin ? row.ownedCount : Math.max(0, row.ownedCount - row.placedCount)
                    const tierMeta = TIER_META[item.tier]
                    return (
                      <article key={item.id} className="dollhouse-storage-card">
                        <div className="dollhouse-card-art">
                          <DollhouseItemGraphic item={item} isNight={state.weatherMode === 'starry'} />
                          <span className="tier-pill" style={{ background: tierMeta.color }}>{tierMeta.stars}</span>
                        </div>
                        <div className="dollhouse-card-meta">
                          <strong>{item.name}</strong>
                          <small>{MOUNT_LABELS[item.mountType]} · 拥有 {row.ownedCount}{item.isSkin ? ' (外观)' : ` / 闲置 ${freeCount}`}</small>
                        </div>
                        <div className="dollhouse-card-btns">
                          {isPlayablePlayground(item) && (
                            <button
                              className="button compact play-btn"
                              disabled={busy}
                              onClick={() => setConfirmAction({ kind: 'play-playground', item })}
                            >
                              <Play size={13} fill="currentColor" /> 玩耍
                            </button>
                          )}
                          <button
                            className="button compact primary"
                            disabled={busy || (!item.isSkin && freeCount <= 0)}
                            onClick={() => handleQuickPlace(item)}
                          >
                            摆放
                          </button>
                          <button
                            className="button compact secondary"
                            disabled={busy}
                            title={`回收返还 ${dollhouseResalePrice(item.price)} 钻石`}
                            onClick={() => setConfirmAction({ kind: 'sell', item })}
                          >
                            <Trash2 size={14} /> {dollhouseResalePrice(item.price)} 钻
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {drawerTab === 'shop' && (
            <div className="dollhouse-drawer-body">
              <div className="dollhouse-shop-controls">
                <div className="dollhouse-group-tabs">
                  {GROUPS.map((g) => (
                    <button
                      key={g}
                      className={!mountFilter && shopGroup === g ? 'active' : ''}
                      onClick={() => {
                        setMountFilter(null)
                        setShopGroup(g)
                      }}
                    >
                      {GROUP_LABELS[g]}
                    </button>
                  ))}
                </div>
                <label className="dollhouse-search">
                  <Search size={16} />
                  <input
                    value={shopQuery}
                    onChange={(event) => setShopQuery(event.target.value)}
                    placeholder="搜索品种或款式，如 床、吊灯、樱花..."
                  />
                </label>
              </div>

              {mountFilter && (
                <div className="dollhouse-filter-chip">
                  <span>筛选摆放位：「{MOUNT_LABELS[mountFilter]}」</span>
                  <button onClick={() => setMountFilter(null)}>查看全部分类</button>
                </div>
              )}

              <div className="dollhouse-family-list">
                {filteredFamilies.map((family) => {
                  const completed = state.completedFamilyIds.includes(family.id)
                  return (
                    <section key={family.id} className={`dollhouse-family-card ${family.released ? '' : 'is-locked-family'}`}>
                      <header className="dollhouse-family-head">
                        <div>
                          <strong>{family.name}</strong>
                          <small>{MOUNT_LABELS[family.mountType]}{family.stackable ? ' · 可多件摆放' : ''}{family.isSkin ? ' · 外观皮肤' : ''}</small>
                        </div>
                        {!family.released ? (
                          <span className="family-wip-badge"><Lock size={12} /> 精绘升级中</span>
                        ) : completed ? (
                          <span className="family-done-badge">✓ 已集齐</span>
                        ) : null}
                      </header>
                      {!family.released ? (
                        <div className="dollhouse-family-locked-note">
                          该品类正在按更高精绘标准重制，暂未开放购买与预览
                        </div>
                      ) : (
                      <div className="dollhouse-variant-row">
                        {family.variantIds.map((vid) => {
                          const item = dollhouseItemById(vid)!
                          const status = getVariantStatus(item, inventoryMap)
                          const tierMeta = TIER_META[item.tier]
                          const canBuyMore = status.unlockedToBuy && (
                            item.stackable ? status.ownedCount < 6 : status.ownedCount === 0
                          )

                          return (
                            <div
                              key={item.id}
                              className={`dollhouse-variant-tile tier-${item.tier} ${status.everOwned ? 'owned' : ''} ${status.isNextUpgrade ? 'next-up' : ''}`}
                            >
                              <button
                                className="dollhouse-variant-preview-btn"
                                onClick={() => startPreview(item)}
                                title="点击在当前场景预览 5 秒"
                              >
                                <span className="tier-pill" style={{ background: tierMeta.color }}>{tierMeta.stars}</span>
                                <DollhouseItemGraphic item={item} isNight={state.weatherMode === 'starry'} />
                                <strong>{item.name}</strong>
                              </button>

                              {item.gachaOnly ? (
                                <button
                                  className="variant-action-btn gacha-only"
                                  onClick={() => setDrawerTab('gacha')}
                                >
                                  <Gift size={13} /> 扭蛋限定
                                </button>
                              ) : !status.unlockedToBuy ? (
                                <span className="variant-lock-hint" title={`先拥有「${status.prerequisiteName}」后解锁`}>
                                  <Lock size={12} /> 需「{status.prerequisiteName}」
                                </span>
                              ) : canBuyMore ? (
                                <button
                                  className="variant-action-btn buy"
                                  disabled={busy}
                                  onClick={() => setConfirmAction({ kind: 'buy', item })}
                                >
                                  <Gem size={12} fill="currentColor" /> {item.price} 钻
                                  {status.isNextUpgrade ? ' 升级' : ' 再买'}
                                </button>
                              ) : (
                                isPlayablePlayground(item) ? (
                                  <button
                                    className="variant-action-btn play"
                                    disabled={busy}
                                    onClick={() => setConfirmAction({ kind: 'play-playground', item })}
                                  >
                                    <Play size={12} fill="currentColor" /> 玩耍 {PLAYGROUND_PLAY_COST}糖
                                  </button>
                                ) : (
                                  <span className="variant-owned-tag">✓ 已拥有</span>
                                )
                              )}
                            </div>
                          )
                        })}
                      </div>
                      )}
                    </section>
                  )
                })}
              </div>
            </div>
          )}

          {drawerTab === 'gacha' && (
            <div className="dollhouse-drawer-body dollhouse-gacha-panel">
              <div className="gacha-hero-card">
                <div>
                  <span className="eyebrow">钻石专属扭蛋机 · 1 钻石 = {DIAMOND_CANDY_RATE} 糖果</span>
                  <h4>幸运惊喜扭蛋机</h4>
                  <p>单次扭蛋仅需 {GACHA_CONFIG.singleDiamondCost} 钻石，扭蛋不受逐级购买限制，有机会直接抽中高级款式！</p>
                </div>
                <div className="gacha-wallet-strip">
                  <span className="gacha-tickets-pill">
                    <Gem size={16} fill="currentColor" /> 钻石：<strong>{state.diamonds ?? 0}</strong>
                  </span>
                  <span className="gacha-tickets-pill">
                    <Ticket size={16} /> 免费券：<strong>{state.freeGachaTickets}</strong>
                  </span>
                  <button className="button compact secondary" onClick={() => setExchangeOpen(true)}>
                    <ArrowRightLeft size={14} /> 糖果换钻石
                  </button>
                </div>
              </div>

              <div className="gacha-draw-actions">
                {state.freeGachaTickets > 0 && (
                  <button
                    className="button primary"
                    disabled={busy}
                    onClick={() => setConfirmAction({ kind: 'gacha', mode: 'ticket', cost: 0 })}
                  >
                    <Ticket size={18} /> 使用免费券单抽
                  </button>
                )}
                <button
                  className="button primary"
                  disabled={busy}
                  onClick={() => setConfirmAction({ kind: 'gacha', mode: 'single', cost: GACHA_CONFIG.singleDiamondCost })}
                >
                  <Gem size={17} fill="currentColor" /> 单次扭蛋 ({GACHA_CONFIG.singleDiamondCost} 钻石)
                </button>
                <button
                  className="button primary gacha-five-btn"
                  disabled={busy}
                  onClick={() => setConfirmAction({ kind: 'gacha', mode: 'five', cost: GACHA_CONFIG.fiveDiamondCost })}
                >
                  <Sparkles size={17} /> 五连扭蛋 ({GACHA_CONFIG.fiveDiamondCost} 钻石 · 必出 3★+)
                </button>
              </div>

              <div className="gacha-stats-box">
                <div className="gacha-pity-row">
                  <span>小保底（5抽必出 3★+）</span>
                  <strong>{state.gachaPityT3} / {GACHA_CONFIG.pityT3}</strong>
                </div>
                <div className="gacha-pity-row">
                  <span>大保底（15抽必出 4★+）</span>
                  <strong>{state.gachaPityT4} / {GACHA_CONFIG.pityT4}</strong>
                </div>
                <div className="gacha-pity-row">
                  <span>传说保底（40抽必出 5★）</span>
                  <strong>{state.gachaPityT5} / {GACHA_CONFIG.pityT5}</strong>
                </div>
                <div className="gacha-pity-row">
                  <span>今日钻石抽奖次数</span>
                  <strong>{dailyGachaLimit > 0 ? `${todayPaidGachaCount} / ${dailyGachaLimit}` : `${todayPaidGachaCount}（不限）`}</strong>
                </div>
              </div>

              <div className="gacha-odds-note">
                <strong>概率公示：</strong>1★ 50% · 2★ 25% · 3★ 15% · 4★ 8% · 5★ 2%（未拥有款式权重 ×2；重复外观或满堆叠自动按 1/3 价格折算糖果返还）
              </div>
            </div>
          )}

          {drawerTab === 'level' && (
            <div className="dollhouse-drawer-body">
              <div className="dollhouse-level-summary">
                <div>
                  <strong>Lv.{state.level} {levelConfig.title}</strong>
                  <p>
                    当前温馨值 <b>{state.cozyScore}</b>
                    {nextLevel ? ` · 距离 Lv.${nextLevel.level} 还需 ${Math.max(0, nextLevel.requiredCozy - state.cozyScore)}` : ' · 已达最高传说等级！'}
                  </p>
                </div>
                <div className="dollhouse-tickets-summary">
                  <span>槽位解锁券 <b>{state.slotUnlockTickets}</b></span>
                  <span>集齐品种 <b>{state.completedFamilyIds.length}/{DOLLHOUSE_FAMILIES.length}</b></span>
                </div>
              </div>

              <div className="dollhouse-weather-box">
                <strong>昼夜氛围切换</strong>
                <div className="dollhouse-weather-btns">
                  <button
                    className={state.weatherMode === 'sunny' ? 'active' : ''}
                    onClick={() => handleWeatherChange('sunny')}
                  >
                    <Sun size={16} /> 晴天
                  </button>
                  <button
                    className={state.weatherMode === 'sunset' ? 'active' : ''}
                    disabled={state.level < 4}
                    onClick={() => handleWeatherChange('sunset')}
                  >
                    <Sunset size={16} /> 晚霞 {state.level < 4 ? '(Lv.4)' : ''}
                  </button>
                  <button
                    className={state.weatherMode === 'starry' ? 'active' : ''}
                    disabled={state.level < 7}
                    onClick={() => handleWeatherChange('starry')}
                  >
                    <Moon size={16} /> 星空 {state.level < 7 ? '(Lv.7)' : ''}
                  </button>
                </div>
              </div>

              <div className="dollhouse-milestone-list">
                {DOLLHOUSE_LEVELS.map((lvl) => {
                  const reached = state.level >= lvl.level
                  const rewards: string[] = []
                  if (lvl.freeGachaTickets) rewards.push(`扭蛋券×${lvl.freeGachaTickets}`)
                  if (lvl.slotUnlockTickets) rewards.push(`槽位券×${lvl.slotUnlockTickets}`)
                  if (lvl.candyGift) rewards.push(`糖果+${lvl.candyGift}`)
                  if (lvl.storageBonus) rewards.push(`储物+${lvl.storageBonus}格`)
                  if (lvl.unlocksWeather === 'sunset') rewards.push('晚霞模式')
                  if (lvl.unlocksWeather === 'starry') rewards.push('星空模式')
                  if (lvl.masterBadge) rewards.push('建筑大师铭牌')
                  return (
                    <div key={lvl.level} className={`milestone-row ${reached ? 'reached' : ''}`}>
                      <strong>Lv.{lvl.level} {lvl.title}</strong>
                      <span>{lvl.requiredCozy} 温馨值</span>
                      <small>{rewards.join(' · ') || '基础开启'}</small>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </aside>
      )}

      {/* Confirmation Modal */}
      {confirmAction && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal">
            {confirmAction.kind === 'buy' && (
              <>
                <ShoppingBag size={34} />
                <h2>确认购买「{confirmAction.item.name}」？</h2>
                <p>将花费 {confirmAction.item.price} 颗钻石（+{confirmAction.item.cozyValue} 温馨值）。</p>
              </>
            )}
            {confirmAction.kind === 'sell' && (
              <>
                <Tags size={34} />
                <h2>确认回收「{confirmAction.item.name}」？</h2>
                <p>回收将返还 {dollhouseResalePrice(confirmAction.item.price)} 颗钻石（按 1/3 售价折算，不足 1 钻按 1 钻计），已解锁的高级款式购买资格不会受影响。</p>
              </>
            )}
            {confirmAction.kind === 'unlock-slot' && (
              <>
                <Lock size={34} />
                <h2>解锁「{confirmAction.slot.label}」？</h2>
                <p>
                  {confirmAction.useTicket
                    ? `将消耗 1 张免费槽位解锁券（当前剩余 ${state.slotUnlockTickets} 张）。`
                    : `将花费 ${confirmAction.cost} 颗糖果永久解锁这个摆放位。`}
                </p>
              </>
            )}
            {confirmAction.kind === 'expand-storage' && (
              <>
                <Box size={34} />
                <h2>扩充储物箱容量？</h2>
                <p>花费 {confirmAction.cost} 颗糖果，将储物箱扩充至 {confirmAction.nextCapacity} 格。</p>
              </>
            )}
            {confirmAction.kind === 'gacha' && (
              <>
                <Gift size={34} />
                <h2>{confirmAction.mode === 'five' ? '确认五连扭蛋？' : '确认开启惊喜扭蛋？'}</h2>
                <p>
                  {confirmAction.mode === 'ticket'
                    ? '将消耗 1 张免费扭蛋券，转动扭蛋机随机获得 1 件家具或花园物品。'
                    : `将花费 ${confirmAction.cost} 颗钻石进行${confirmAction.mode === 'five' ? '五连扭蛋（必出 3★ 及以上）' : '单次扭蛋'}。`}
                </p>
              </>
            )}
            {confirmAction.kind === 'play-playground' && (
              <>
                <Play size={34} />
                <h2>去「{confirmAction.item.name}」玩耍？</h2>
                <p>
                  将花费 <strong>{PLAYGROUND_PLAY_COST}</strong> 颗糖果，由你当前变装商城的公主形象畅玩 <strong>{PLAYGROUND_PLAY_DURATION_SECONDS}</strong> 秒专属动画！
                </p>
              </>
            )}
            <div className="modal-actions">
              <button className="button secondary" onClick={() => setConfirmAction(undefined)}>取消</button>
              <button
                className={confirmAction.kind === 'sell' ? 'button danger' : 'button primary'}
                disabled={busy}
                onClick={executeConfirm}
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Candy -> Diamond Exchange Modal */}
      {exchangeOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="diamond-exchange-title">
          <div className="modal dollhouse-exchange-modal">
            <div className="exchange-icon-badge">
              <Gem size={32} fill="currentColor" />
            </div>
            <h2 id="diamond-exchange-title">糖果兑换钻石</h2>
            <p>
              汇率：<strong>1 钻石 = {DIAMOND_CANDY_RATE} 糖果</strong>（当前余额：{balance} 糖果 · {state.diamonds ?? 0} 钻石）
            </p>
            <div className="exchange-presets">
              {[1, 2, 5, 10].map((preset) => (
                <button
                  key={preset}
                  className={exchangeAmount === String(preset) ? 'active' : ''}
                  onClick={() => setExchangeAmount(String(preset))}
                >
                  <strong>{preset} 钻</strong>
                  <small>{preset * DIAMOND_CANDY_RATE} 糖果</small>
                </button>
              ))}
            </div>
            <label className="exchange-custom-row">
              <span>自定义钻石数</span>
              <input
                inputMode="numeric"
                value={exchangeAmount}
                onChange={(event) => setExchangeAmount(event.target.value.replace(/\D/g, '').slice(0, 4))}
                aria-label="兑换钻石数量"
              />
            </label>
            <p className="exchange-cost-preview">
              需消耗 <strong>{(Number(exchangeAmount) || 0) * DIAMOND_CANDY_RATE}</strong> 颗糖果
            </p>
            <div className="modal-actions">
              <button className="button secondary" onClick={() => setExchangeOpen(false)}>取消</button>
              <button
                className="button primary"
                disabled={busy || !Number(exchangeAmount) || (Number(exchangeAmount) * DIAMOND_CANDY_RATE) > balance}
                onClick={handleExchangeDiamonds}
              >
                确认兑换
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gacha Result Modal */}
      {gachaResults && (
        <GachaModal results={gachaResults} onClose={() => setGachaResults(undefined)} />
      )}

      {/* 30-second Playground Play View with dressed-up Princess */}
      {activePlayItem && (
        <PlaygroundPlayView
          item={activePlayItem}
          appearance={avatarAppearance}
          durationSeconds={PLAYGROUND_PLAY_DURATION_SECONDS}
          onFinish={() => {
            const finishedName = activePlayItem.name
            setActivePlayItem(undefined)
            notify(`在「${finishedName}」玩耍结束啦，好开心！`)
          }}
        />
      )}
    </div>
  )
}
