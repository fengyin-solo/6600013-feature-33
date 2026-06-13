import { useDesignStore } from '../store/design'
import { getPatternInfo } from '../data/patternInfo'

export default function PatternInfoPanel() {
  const store = useDesignStore()
  const info = getPatternInfo(store.pattern)

  if (!info) return null

  const applySuggestion = () => {
    store.setParam('iterations', info.suggestion.iterations)
    store.setParam('scale', info.suggestion.scale)
    store.setParam('strokeWidth', info.suggestion.strokeWidth)
    store.setParam('opacity', info.suggestion.opacity)
  }

  return (
    <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{info.emoji}</span>
        <h3 className="font-bold text-sm text-white">{info.label}</h3>
      </div>

      <p className="text-xs text-gray-400 mb-3 leading-relaxed">{info.description}</p>

      <div className="mb-3">
        <h4 className="text-xs font-medium text-indigo-400 mb-1">✨ 图案特点</h4>
        <ul className="text-xs text-gray-300 space-y-0.5">
          {info.features.map((f, i) => (
            <li key={i} className="flex gap-1.5">
              <span className="text-indigo-400">•</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-xs font-medium text-green-400">⚙️ 参数建议</h4>
          <button
            onClick={applySuggestion}
            className="text-xs px-2 py-0.5 bg-green-600 hover:bg-green-500 rounded transition-colors"
          >
            应用
          </button>
        </div>
        <div className="grid grid-cols-2 gap-1 text-xs text-gray-300">
          <div className="flex justify-between bg-gray-700/50 px-2 py-1 rounded">
            <span className="text-gray-500">迭代</span>
            <span className="font-mono">{info.suggestion.iterations}</span>
          </div>
          <div className="flex justify-between bg-gray-700/50 px-2 py-1 rounded">
            <span className="text-gray-500">缩放</span>
            <span className="font-mono">{info.suggestion.scale.toFixed(2)}</span>
          </div>
          <div className="flex justify-between bg-gray-700/50 px-2 py-1 rounded">
            <span className="text-gray-500">描边</span>
            <span className="font-mono">{info.suggestion.strokeWidth.toFixed(1)}</span>
          </div>
          <div className="flex justify-between bg-gray-700/50 px-2 py-1 rounded">
            <span className="text-gray-500">透明</span>
            <span className="font-mono">{info.suggestion.opacity.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <h4 className="text-xs font-medium text-yellow-400 mb-1">👁 预览侧重点</h4>
        <ul className="text-xs text-gray-300 space-y-0.5">
          {info.previewFocus.map((f, i) => (
            <li key={i} className="flex gap-1.5">
              <span className="text-yellow-400">•</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-xs font-medium text-pink-400 mb-1">🎯 适用场景</h4>
        <div className="flex flex-wrap gap-1">
          {info.useCases.map((u, i) => (
            <span
              key={i}
              className="text-xs px-2 py-0.5 bg-pink-900/30 text-pink-300 rounded-full border border-pink-800/50"
            >
              {u}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
