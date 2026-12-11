// crypto.randomUUID só existe em contexto seguro (https ou localhost).
// Ao testar pelo IP da rede local (http://192.168...), ele não existe e o app quebraria ao abrir.
// Aqui geramos um UUID v4 com crypto.getRandomValues, que funciona em qualquer contexto.
if (typeof crypto !== "undefined" && typeof crypto.randomUUID !== "function") {
    Object.defineProperty(crypto, "randomUUID", {
        configurable: true,
        value: () => {
            const b = crypto.getRandomValues(new Uint8Array(16))
            b[6] = (b[6] & 0x0f) | 0x40
            b[8] = (b[8] & 0x3f) | 0x80
            const h = Array.from(b, x => x.toString(16).padStart(2, "0")).join("")
            return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
        },
    })
}
