import '../styles/main.css'

import { initNavbar } from './navbar.js'
import { initContactForm } from './contact.js'
import {
  footerAnimation,
  bannerGlowAnimation,
  headlineRevealAnimation,
  headingsRevealAnimation,
} from './animations.js'
import { initChat } from './chat.js'
import { switchTheme } from './switch.js'
import { initConsent } from './consent.js'

initNavbar()
initContactForm()
footerAnimation()
bannerGlowAnimation()
headlineRevealAnimation()
headingsRevealAnimation()
initChat()
switchTheme()
initConsent()
