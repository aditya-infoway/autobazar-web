import { Capacitor } from '@capacitor/core'
import { App } from '@capacitor/app'
import { StatusBar, Style } from '@capacitor/status-bar'
import { SplashScreen } from '@capacitor/splash-screen'

export const isNative = Capacitor.isNativePlatform()

export async function initCapacitor() {
  if (!isNative) return

  const platform = Capacitor.getPlatform()
  document.documentElement.classList.add('capacitor-native', `capacitor-${platform}`)

  try {
    await StatusBar.setStyle({ style: Style.Light })
    await StatusBar.setBackgroundColor({ color: '#1D4ED8' })
    // Android already reserves status-bar space; overlay causes a blank gap above the header.
    await StatusBar.setOverlaysWebView({ overlay: platform === 'ios' })
  } catch {
    /* StatusBar plugin unavailable on some devices */
  }

  try {
    await SplashScreen.hide()
  } catch {
    /* ignore */
  }

  App.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack) {
      window.history.back()
    } else {
      App.exitApp()
    }
  })
}
  