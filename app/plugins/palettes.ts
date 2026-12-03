export default defineNuxtPlugin(() => {
  useHead({ style: [{ innerHTML: paletteCss() }] })
})
