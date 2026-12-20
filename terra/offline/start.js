const manifest={"main-DlIZ22OB.js":{"imports":[],"lazy":["plants-jEtziQDp.js","coast-C1FSaVZS.js","sanctuary-CfFqG3of.js","giza-CXkzENNl.js","district-CHyaI0BK.js","life-By_GAd8d.js"]},"coast-C1FSaVZS.js":{"imports":["main-DlIZ22OB.js","plants-jEtziQDp.js","instances-B4kUxpvY.js"],"lazy":[]},"district-CHyaI0BK.js":{"imports":["instances-B4kUxpvY.js","main-DlIZ22OB.js","driving-R6XM1dOw.js","plants-jEtziQDp.js"],"lazy":[]},"driving-R6XM1dOw.js":{"imports":["main-DlIZ22OB.js"],"lazy":[]},"giza-CXkzENNl.js":{"imports":["main-DlIZ22OB.js","instances-B4kUxpvY.js"],"lazy":[]},"instances-B4kUxpvY.js":{"imports":["main-DlIZ22OB.js"],"lazy":["recipes-Cz2VQOWP.js"]},"life-By_GAd8d.js":{"imports":["driving-R6XM1dOw.js","main-DlIZ22OB.js"],"lazy":[]},"plants-jEtziQDp.js":{"imports":["rolldown-runtime-BeOu8PzR.js","instances-B4kUxpvY.js","main-DlIZ22OB.js"],"lazy":[]},"recipes-Cz2VQOWP.js":{"imports":["rolldown-runtime-BeOu8PzR.js","main-DlIZ22OB.js"],"lazy":[]},"rolldown-runtime-BeOu8PzR.js":{"imports":[],"lazy":[]},"sanctuary-CfFqG3of.js":{"imports":["main-DlIZ22OB.js","plants-jEtziQDp.js","instances-B4kUxpvY.js"],"lazy":[]}},entry="main-DlIZ22OB.js";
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
