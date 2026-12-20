const manifest={"main-Dozxv7N4.js":{"imports":[],"lazy":["plants-DMA7O0md.js","coast-bzxJZOND.js","sanctuary-CAO09YfZ.js","giza-D3GtCQEI.js","district-TjP9UdbV.js","life-B3Akv3xL.js"]},"coast-bzxJZOND.js":{"imports":["main-Dozxv7N4.js","plants-DMA7O0md.js","instances-Dxqe14UH.js"],"lazy":[]},"district-TjP9UdbV.js":{"imports":["instances-Dxqe14UH.js","main-Dozxv7N4.js","driving-FWGz6zC-.js","plants-DMA7O0md.js"],"lazy":[]},"driving-FWGz6zC-.js":{"imports":["main-Dozxv7N4.js"],"lazy":[]},"giza-D3GtCQEI.js":{"imports":["main-Dozxv7N4.js","instances-Dxqe14UH.js"],"lazy":[]},"instances-Dxqe14UH.js":{"imports":["main-Dozxv7N4.js"],"lazy":["recipes-BUesfKy5.js"]},"life-B3Akv3xL.js":{"imports":["driving-FWGz6zC-.js","main-Dozxv7N4.js"],"lazy":[]},"plants-DMA7O0md.js":{"imports":["rolldown-runtime-BeOu8PzR.js","instances-Dxqe14UH.js","main-Dozxv7N4.js"],"lazy":[]},"recipes-BUesfKy5.js":{"imports":["rolldown-runtime-BeOu8PzR.js","main-Dozxv7N4.js"],"lazy":[]},"rolldown-runtime-BeOu8PzR.js":{"imports":[],"lazy":[]},"sanctuary-CAO09YfZ.js":{"imports":["main-Dozxv7N4.js","plants-DMA7O0md.js","instances-Dxqe14UH.js"],"lazy":[]}},entry="main-Dozxv7N4.js";
// Classic scripts also work on file:// where browsers block ES module fetches.
// Static imports are ready before a factory runs. A dynamic import requests
// its own dependency graph just once, even for overlapping flights.
;(() => {
  const definitions = new Map()
  const modules = new Map()
  const pending = new Map()
  const base = new URL('.', document.currentScript.src)

  window.terraDefine = (name, factory) => definitions.set(name, factory)
  function read(name) {
    if (pending.has(name)) return pending.get(name)
    const result = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = new URL(name, base).href
      script.onload = () => (definitions.has(name) ? resolve() : reject(new Error(name)))
      script.onerror = () => reject(new Error(name))
      document.head.append(script)
    })
    pending.set(name, result)
    return result
  }

  function execute(name) {
    if (modules.has(name)) return modules.get(name)
    const factory = definitions.get(name)
    if (!factory) throw new Error(name)
    const module = { exports: {} }
    modules.set(name, module.exports)
    const require = (id) => {
      const file = id.replace(/^\.\//, '')
      if (manifest[name].lazy.includes(file)) return load(file)
      return execute(file)
    }
    factory(module, module.exports, require)
    modules.set(name, module.exports)
    definitions.delete(name)
    return module.exports
  }
  async function load(name) {
    const files = new Set()
    function collect(file) {
      if (files.has(file) || modules.has(file)) return
      files.add(file)
      for (const dependency of manifest[file].imports) collect(dependency)
    }
    collect(name)
    await Promise.all(Array.from(files, read))
    return execute(name)
  }
  load(entry).catch((error) => {
    document.querySelector('#ui').textContent =
      '無法開啟地球，請將 Terra.html 與 offline 及 previews 資料夾放在一起。'
    console.error(error)
  })
})()
