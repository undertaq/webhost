const manifest={"main-4FcnX25P.js":{"imports":[],"lazy":["plants-C2j3Ieon.js","coast-heQmcl7C.js","sanctuary-BEfKRiFU.js","giza-uQ1KMEP4.js","district-QOztistK.js","life-do4AzYTV.js"]},"coast-heQmcl7C.js":{"imports":["main-4FcnX25P.js","plants-C2j3Ieon.js","instances-C92tKM7u.js"],"lazy":[]},"district-QOztistK.js":{"imports":["instances-C92tKM7u.js","main-4FcnX25P.js","driving-Dfp4GBD1.js","plants-C2j3Ieon.js"],"lazy":[]},"driving-Dfp4GBD1.js":{"imports":["main-4FcnX25P.js"],"lazy":[]},"giza-uQ1KMEP4.js":{"imports":["main-4FcnX25P.js","instances-C92tKM7u.js"],"lazy":[]},"instances-C92tKM7u.js":{"imports":["main-4FcnX25P.js"],"lazy":["recipes-DaoodLgR.js"]},"life-do4AzYTV.js":{"imports":["driving-Dfp4GBD1.js","main-4FcnX25P.js"],"lazy":[]},"plants-C2j3Ieon.js":{"imports":["rolldown-runtime-BeOu8PzR.js","instances-C92tKM7u.js","main-4FcnX25P.js"],"lazy":[]},"recipes-DaoodLgR.js":{"imports":["rolldown-runtime-BeOu8PzR.js","main-4FcnX25P.js"],"lazy":[]},"rolldown-runtime-BeOu8PzR.js":{"imports":[],"lazy":[]},"sanctuary-BEfKRiFU.js":{"imports":["main-4FcnX25P.js","plants-C2j3Ieon.js","instances-C92tKM7u.js"],"lazy":[]}},entry="main-4FcnX25P.js";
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
